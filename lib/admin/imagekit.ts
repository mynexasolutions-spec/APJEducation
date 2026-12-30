import "server-only";
import { createHmac, randomBytes } from "node:crypto";
import { env } from "@/lib/env";
import { uploads, type UploadKind } from "./config";

const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");

/**
 * Permission for one upload straight from the browser to ImageKit. Folder, name, size and type are part of the
 * signature, so changing any of them makes ImageKit refuse the file. The private key stays here.
 */
export function signUpload(kind: UploadKind, fileName: string) {
  const { folder, types, maxMb } = uploads[kind];
  const now = Math.floor(Date.now() / 1000);
  const fields = {
    fileName,
    folder,
    useUniqueFileName: "true",
    checks: `"file.size" <= "${maxMb}mb" AND "file.mime" IN [${types.map((t) => `"${t}"`).join(", ")}]`,
  };
  const body = `${encode({ alg: "HS256", typ: "JWT", kid: env.imagekitPublicKey })}.${encode({ ...fields, jti: randomBytes(12).toString("hex"), iat: now, exp: now + 600 })}`;
  const signature = createHmac("sha256", env.imagekitPrivateKey).update(body).digest("base64url");
  return { url: "https://upload.imagekit.io/api/v2/files/upload", fields: { ...fields, token: `${body}.${signature}` } };
}

export interface StoredFile { id: string; name: string; url: string; size: number; created: string }

async function api(path: string, init?: RequestInit) {
  const res = await fetch(`https://api.imagekit.io/v1${path}`, {
    ...init, cache: "no-store", signal: AbortSignal.timeout(15_000),
    headers: { Authorization: `Basic ${Buffer.from(`${env.imagekitPrivateKey}:`).toString("base64")}` },
  });
  if (!res.ok) throw new Error(`ImageKit answered ${res.status}`);
  return res.status === 204 ? null : res.json();
}

const clean = (f: { fileId: string; name: string; url: string; size: number; createdAt: string }): StoredFile =>
  ({ id: f.fileId, name: f.name, url: f.url.split("?")[0], size: f.size, created: f.createdAt });

export async function listFiles(kind: UploadKind, skip = 0, limit = 60): Promise<StoredFile[]> {
  const query = new URLSearchParams({ path: uploads[kind].folder, type: "file", sort: "DESC_CREATED", limit: String(limit), skip: String(skip) });
  return (await api(`/files?${query}`)).map(clean);
}
export const fileDetails = async (id: string) => clean(await api(`/files/${encodeURIComponent(id)}/details`));
export const deleteFile = (id: string) => api(`/files/${encodeURIComponent(id)}`, { method: "DELETE" });
