// Builds the sample PDFs in public/resources and the list in supabase/seed/pdf-manifest.json.
// Run: npm run pdfs   (needs Google Chrome or Edge; set CHROME_PATH if it is not found)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { papers } from "../content/papers.mjs";
import { booklets } from "../content/booklets.mjs";
import { examNames } from "../content/exam-names.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "resources");

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Small seeded shuffle, so rebuilding never changes the answer key. */
function shuffle(items, seedText) {
  let seed = 7;
  for (const ch of seedText) seed = (seed * 31 + ch.codePointAt(0)) >>> 0;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 2 ** 32) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const logo = `data:image/png;base64,${readFileSync(path.join(root, "public", "logo-192.png")).toString("base64")}`;

const css = `
@page { size: A4; margin: 14mm 15mm 16mm; }
* { box-sizing: border-box; }
body { margin: 0; font: 11pt/1.5 "Segoe UI", Arial, sans-serif; color: #14233c; }
header { display: flex; align-items: center; gap: 12px; border-bottom: 2.5px solid #163a63; padding-bottom: 9px; }
header img { width: 50px; height: 50px; }
header b { display: block; font-size: 14pt; color: #163a63; line-height: 1.2; }
header span { font-size: 9pt; color: #51607a; }
.sample { margin: 12px 0; padding: 8px 12px; border: 1.5px solid #b5461e; color: #8c3212; font-size: 9.5pt; border-radius: 4px; }
h1 { font-size: 17pt; line-height: 1.25; margin: 14px 0 3px; color: #163a63; }
.meta { font-size: 10pt; color: #51607a; margin: 0 0 6px; }
h2 { font-size: 12.5pt; color: #163a63; margin: 16px 0 5px; padding-bottom: 3px; border-bottom: 1px solid #cfdbe8; break-after: avoid; }
ol.q { padding-left: 22px; margin: 12px 0; }
ol.q > li { margin-bottom: 13px; break-inside: avoid; padding-left: 4px; }
.opts { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 22px; margin-top: 4px; }
.key { break-before: page; }
table { border-collapse: collapse; width: 100%; margin-top: 10px; }
td, th { border: 1px solid #cfdbe8; padding: 6px 10px; text-align: left; font-size: 10.5pt; }
th { background: #eaf2f9; color: #163a63; }
ul { margin: 5px 0; padding-left: 20px; } li { margin-bottom: 4px; }
.practice { break-inside: avoid; }
footer { margin-top: 20px; font-size: 8.5pt; color: #51607a; border-top: 1px solid #cfdbe8; padding-top: 6px; }
`;

const shell = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body>
<header><img src="${logo}" alt=""><div><b>APJ Education</b><span>Free resources for competitive exams</span></div></header>${body}
<footer>APJ Education is not a government website and is not linked to any examination body.</footer></body></html>`;

function paperHtml(set, year, title) {
  const rows = set.years[year].trim().split("\n").map((line) => line.split("|").map((s) => s.trim()));
  const key = [];
  const items = rows.map((cells, i) => {
    if (cells.length !== 5 || cells.some((c) => !c)) throw new Error(`Bad question: ${set.exam} ${year} #${i + 1}`);
    const [question, answer, ...wrong] = cells;
    const options = shuffle([answer, ...wrong], `${set.exam}${year}${i}`);
    if (new Set(options).size !== 4) throw new Error(`Repeated option: ${set.exam} ${year} #${i + 1}`);
    key.push([i + 1, "ABCD"[options.indexOf(answer)], answer]);
    return `<li>${esc(question)}<div class="opts">${options.map((o, n) => `<div>(${"ABCD"[n]}) ${esc(o)}</div>`).join("")}</div></li>`;
  });
  const html = shell(title, `
<h1>${esc(title)}</h1>
<p class="meta">${esc(examNames[set.exam].full)} &nbsp;|&nbsp; ${items.length} questions &nbsp;|&nbsp; ${items.length * set.marksEach} marks &nbsp;|&nbsp; ${set.minutes} minutes</p>
<div class="sample"><b>SAMPLE PAPER.</b> These practice questions were written to preview the website. This is not the official ${year} question paper.</div>
<ol class="q">${items.join("")}</ol>
<section class="key"><h2>Answer key</h2><table><tr><th>Question</th><th>Option</th><th>Answer</th></tr>
${key.map(([n, l, a]) => `<tr><td>${n}</td><td>${l}</td><td>${esc(a)}</td></tr>`).join("")}</table></section>`);
  return { html, questions: items.length };
}

const bookletHtml = (b) => shell(b.title, `
<h1>${esc(b.title)}</h1>
<p class="meta">${esc(examNames[b.exam].full)} &nbsp;|&nbsp; ${esc(b.subject)}</p>
<div class="sample"><b>SAMPLE BOOKLET.</b> Short notes written to preview the website. Check facts and rules against your textbooks and the official syllabus.</div>
${b.sections.map(([h, items]) => `<h2>${esc(h)}</h2><ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("")}
<div class="practice"><h2>Try these</h2><ol>${b.practice.map((p) => `<li>${esc(p)}</li>`).join("")}</ol></div>`);

const work = mkdtempSync(path.join(tmpdir(), "apj-pdf-"));

function render(html, relFile) {
  const htmlFile = path.join(work, "page.html");
  const target = path.join(outDir, relFile);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(htmlFile, html, "utf8");
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${path.join(work, "profile")}`,
    "--no-pdf-header-footer", `--print-to-pdf=${target}`, pathToFileURL(htmlFile).href,
  ], { stdio: "ignore", timeout: 60_000 });
  const pages = (readFileSync(target, "latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
  return { file: `/resources/${relFile}`, sizeKb: Math.max(1, Math.round(statSync(target).size / 1024)), pages };
}

const manifest = { papers: [], booklets: [] };
try {
  for (const set of papers) {
    for (const year of Object.keys(set.years).sort().reverse()) {
      const title = `${examNames[set.exam].short} ${year} | ${set.paper}`;
      const { html, questions } = paperHtml(set, year, title);
      const info = render(html, `papers/${set.exam}-${year}-sample.pdf`);
      manifest.papers.push({ exam: set.exam, year: Number(year), paper: set.paper, questions, ...info });
      console.log(info.file, `${info.pages}p`, `${info.sizeKb}KB`);
    }
  }
  for (const b of booklets) {
    const info = render(bookletHtml(b), `booklets/${b.slug}.pdf`);
    manifest.booklets.push({ slug: b.slug, exam: b.exam, title: b.title, subject: b.subject, summary: b.summary, ...info });
    console.log(info.file, `${info.pages}p`, `${info.sizeKb}KB`);
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
mkdirSync(path.join(root, "data"), { recursive: true });
writeFileSync(path.join(root, "supabase", "seed", "pdf-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
