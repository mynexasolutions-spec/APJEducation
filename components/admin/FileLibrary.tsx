"use client";

import { useRef, useState } from "react";
import Icon from "@/components/Icon";
import { removeFile } from "@/lib/admin/actions";
import { uploads, type UploadKind } from "@/lib/admin/config";
import type { StoredFile } from "@/lib/admin/imagekit";
import { useUI } from "./AdminUI";
import DeleteButton from "./DeleteButton";
import FileGrid, { FileFace } from "./FilePicker";
import { iconButton, primary, segment, segments } from "./ui";
import { upload } from "./upload";

export default function FileLibrary() {
  const { notify } = useUI();
  const [kind, setKind] = useState<UploadKind>("image");
  const [added, setAdded] = useState<Record<UploadKind, StoredFile[]>>({ image: [], pdf: [] });
  const [progress, setProgress] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const add = async (files: FileList | null) => {
    const list = [...(files ?? [])];
    let done = 0;
    try {
      for (const file of list) {
        const { file: stored } = await upload(kind, file, (p) => setProgress(`Uploading ${done + 1} of ${list.length}: ${p}%`));
        setAdded((all) => ({ ...all, [kind]: [stored, ...all[kind]] }));
        done++;
      }
      if (done) notify(`${done} ${done === 1 ? "file" : "files"} uploaded.`);
    } catch (e) {
      notify(`${list[done].name}: ${(e as Error).message}`, true);
    }
    setProgress(null);
    if (input.current) input.current.value = "";
  };

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className={segments}>
          {(["image", "pdf"] as const).map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className={segment}>{k === "image" ? "Photos" : "PDFs"}</button>)}
        </div>
        <label className={`${primary} cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy ${progress ? "pointer-events-none" : ""}`}>
          <Icon name={progress ? "spinner" : "plus"} className={`h-5 w-5 ${progress ? "spin" : ""}`} /> {progress ?? (kind === "image" ? "Upload photos" : "Upload PDFs")}
          <input ref={input} type="file" multiple accept={uploads[kind].types.join(",")} disabled={!!progress} onChange={(e) => add(e.target.files)} className="sr-only" />
        </label>
      </div>
      <p className="mb-4 text-muted">{uploads[kind].label}</p>
      <FileGrid key={kind} kind={kind} added={added[kind]} render={(f, onRemoved) => {
        const remove = <DeleteButton icon name={f.name} action={() => removeFile(f.id)} done={`${f.name} deleted.`} onDone={onRemoved} />;
        const open = <a href={f.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${f.name}`} title="Open" className={iconButton}><Icon name="eye" /></a>;
        return kind === "image"
          ? <div className="overflow-clip rounded-2xl bg-white ring-1 ring-line transition-shadow hover:ring-gold"><FileFace kind={kind} file={f} /><div className="flex justify-end border-t border-line px-1">{open}{remove}</div></div>
          : <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3 py-2.5 ring-1 ring-line hover:ring-gold"><FileFace kind={kind} file={f} /><span className="flex">{open}{remove}</span></div>;
      }} />
    </>
  );
}
