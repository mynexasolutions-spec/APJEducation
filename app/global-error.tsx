"use client";

/** Last resort, when even the header and footer cannot be shown. It carries its own styles because the site's are not loaded here. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const button = { minHeight: 44, padding: "10px 22px", borderRadius: 6, border: "1px solid #a83f1a", font: "inherit", fontWeight: 600, cursor: "pointer", textDecoration: "none" };
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#eef5fa", color: "#14233c", fontFamily: "system-ui, 'Noto Sans Devanagari', sans-serif", lineHeight: 1.6 }}>
        <title>Something went wrong | APJ Education</title>
        <main style={{ boxSizing: "border-box", width: "min(560px, calc(100% - 32px))", padding: 32, background: "#fff", borderRadius: 16, borderTop: "4px solid #d9a62e" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the image component may be what failed */}
          <img src="/logo-192.png" alt="APJ Education" width={64} height={64} />
          <h1 style={{ margin: "12px 0 0", color: "#163a63", lineHeight: 1.2 }}>The website did not load properly</h1>
          <p lang="hi" style={{ margin: "6px 0 0", color: "#a83f1a", fontWeight: 600 }}>वेबसाइट ठीक से नहीं खुली</p>
          <p>Check your internet connection and try again.</p>
          <p style={{ display: "flex", flexWrap: "wrap", gap: 12, margin: 0 }}>
            <button type="button" onClick={() => retry()} style={{ ...button, background: "#a83f1a", color: "#fff" }}>Try again</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full reload is wanted here */}
            <a href="/" style={{ ...button, background: "#fff", color: "#a83f1a" }}>Go to home page</a>
          </p>
        </main>
      </body>
    </html>
  );
}
