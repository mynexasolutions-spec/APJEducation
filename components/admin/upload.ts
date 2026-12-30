import { startUpload } from "@/lib/admin/actions";
import { uploads, type UploadKind } from "@/lib/admin/config";
import type { StoredFile } from "@/lib/admin/imagekit";

export interface Uploaded { url: string; sizeKb: number; file: StoredFile }

/** Sends one file from the browser straight to ImageKit. Throws an Error whose message can be shown. */
export async function upload(kind: UploadKind, file: File, onProgress: (percent: number) => void): Promise<Uploaded> {
  const { types, maxMb, label } = uploads[kind];
  if (!(types as readonly string[]).includes(file.type)) throw new Error(`Choose a ${label}.`);
  if (file.size > maxMb * 1024 * 1024) throw new Error(`This file is too large. The limit is ${maxMb} MB.`);

  const ticket = await startUpload(kind, file.name).catch(() => null);
  if (!ticket) throw new Error("The upload could not start. Reload the page and try again.");
  const body = new FormData();
  for (const [name, value] of Object.entries(ticket.fields)) body.append(name, value);
  body.append("file", file);

  return new Promise((resolve, reject) => {
    const failed = () => reject(new Error("The upload did not finish. Check your internet connection and try again."));
    const request = new XMLHttpRequest();
    request.open("POST", ticket.url);
    request.timeout = 300_000;
    request.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100)); };
    request.onerror = request.ontimeout = failed;
    request.onload = () => {
      try {
        const answer = JSON.parse(request.responseText);
        if (request.status !== 200 || !answer.url) return reject(new Error("The file was not accepted. Check that it is a normal photo or PDF."));
        const url = answer.url.split("?")[0];
        resolve({ url, sizeKb: Math.max(1, Math.round(file.size / 1024)), file: { id: answer.fileId, name: answer.name, url, size: file.size, created: new Date().toISOString() } });
      } catch { failed(); }
    };
    request.send(body);
  });
}
