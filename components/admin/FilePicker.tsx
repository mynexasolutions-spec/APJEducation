"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Icon from "@/components/Icon";
import { getFiles } from "@/lib/admin/actions";
import type { UploadKind } from "@/lib/admin/config";
import type { StoredFile } from "@/lib/admin/imagekit";
import { quiet, tile } from "./ui";

const PAGE = 60;
export const fileSize = (bytes: number) => (bytes < 1_048_576 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1_048_576).toFixed(1)} MB`);

/** Uploaded files, newest first. ImageKit lists a change a few seconds late, so files that were just `added` or removed are handled here. */
export default function FileGrid({ kind, added = [], render }: { kind: UploadKind; added?: StoredFile[]; render: (file: StoredFile, onRemoved: () => void) => React.ReactNode }) {
  const [files, setFiles] = useState<StoredFile[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [more, setMore] = useState(false);
  const [removed, setRemoved] = useState<string[]>([]);

  useEffect(() => {
    let current = true;
    getFiles(kind).catch(() => null).then((list) => {
      if (!current) return;
      setFailed(!list);
      setFiles(list ?? []);
      setMore(list?.length === PAGE);
    });
    return () => { current = false; };
  }, [kind]);

  const loadMore = async () => {
    const list = await getFiles(kind, files!.length).catch(() => null);
    if (!list) return setFailed(true);
    setFiles([...files!, ...list]);
    setMore(list.length === PAGE);
  };

  if (!files) return <p className="py-6 text-muted" role="status">Loading files…</p>;
  const shown = [...added.filter((a) => !files.some((f) => f.id === a.id)), ...files].filter((f) => !removed.includes(f.id));
  return (
    <>
      {failed && <p role="alert" className="mb-3 rounded-xl bg-[#fbeae3] px-4 py-3 font-semibold text-brick-deep">The files could not be loaded. Please try again in a moment.</p>}
      {!failed && shown.length === 0 && <p className="py-4 text-muted">Nothing uploaded yet.</p>}
      <ul className={kind === "image" ? "grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(12.5rem,1fr))]" : "space-y-2.5"}>
        {shown.map((f) => <li key={f.id}>{render(f, () => setRemoved((all) => [...all, f.id]))}</li>)}
      </ul>
      {more && <button type="button" onClick={loadMore} className={`${quiet} mt-4`}>Show more</button>}
    </>
  );
}

export function FileFace({ kind, file }: { kind: UploadKind; file: StoredFile }) {
  return kind === "image" ? (
    <>
      <span className="relative block aspect-[3/2] overflow-hidden bg-mist"><Image src={file.url} alt="" fill sizes="(max-width: 640px) 50vw, 300px" className="object-contain p-px" /></span>
      <span className="block truncate px-3 pt-2 font-semibold" title={file.name}>{file.name}</span>
      <span className="block px-3 pb-2 text-muted">{fileSize(file.size)}</span>
    </>
  ) : (
    <span className="flex min-w-0 items-center gap-3 text-left"><span className={`${tile} h-11 w-11`}><Icon name="paper" /></span><span className="min-w-0"><span className="block break-words font-semibold">{file.name}</span><span className="block text-muted">{fileSize(file.size)}</span></span></span>
  );
}
