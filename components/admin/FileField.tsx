"use client";

import { useState } from "react";
import Image from "next/image";
import Icon from "@/components/Icon";
import { uploads, type UploadKind } from "@/lib/admin/config";
import Dialog from "./Dialog";
import FileGrid, { FileFace } from "./FilePicker";
import { quiet, tile } from "./ui";
import { upload } from "./upload";

interface Props { id: string; kind: UploadKind; value: string; invalid?: boolean; describedBy?: string; onChange: (url: string, sizeKb?: number) => void }

/** Upload a new file or pick one that was uploaded before. */
export default function FileField({ id, kind, value, invalid, describedBy, onChange }: Props) {
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [picking, setPicking] = useState(false);
  const [over, setOver] = useState(false);
  const word = kind === "image" ? "photo" : "PDF";

  const add = async (file?: File) => {
    if (!file) return;
    setError("");
    setProgress(0);
    try {
      const { url, sizeKb } = await upload(kind, file, setProgress);
      onChange(url, sizeKb);
    } catch (e) { setError((e as Error).message); }
    setProgress(null);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); if (progress === null) add(e.dataTransfer.files[0]); }}
      className={`flex flex-wrap items-center gap-5 rounded-2xl border-2 border-dashed p-4 transition-colors ${invalid ? "border-brick bg-[#fdf3ee]" : over ? "border-navy bg-[#e2edf6]" : "border-[#b5c7d8] bg-[#f5f9fc]"}`}
    >
      {kind === "image"
        ? <span className="relative grid aspect-[3/2] w-full shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-line sm:w-60">{value ? <Image src={value} alt="Current photo" fill sizes="(max-width: 640px) 90vw, 240px" className="object-contain" /> : <Icon name="image" className="h-10 w-10 text-[#7f95ad]" />}</span>
        : <span className={`${tile} h-14 w-14`}><Icon name="paper" className="h-7 w-7" /></span>}
      <div className="min-w-0 flex-1 basis-56">
        {kind === "pdf" && value && <p className="mb-2 break-words"><a href={value} target="_blank" rel="noopener" className="textlink">{decodeURIComponent(value.split("/").pop()!)}</a></p>}
        <div className="flex flex-wrap gap-2">
          <label className={`${quiet} cursor-pointer !bg-navy !text-white !ring-0 hover:!bg-navy-deep has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy ${progress !== null ? "pointer-events-none" : ""}`}>
            <Icon name={progress !== null ? "spinner" : "plus"} className={`h-5 w-5 ${progress !== null ? "spin" : ""}`} /> {progress !== null ? `Uploading ${progress}%` : value ? `Replace ${word}` : `Upload ${word}`}
            <input id={id} type="file" accept={uploads[kind].types.join(",")} aria-invalid={invalid} aria-describedby={describedBy} disabled={progress !== null} onChange={(e) => { add(e.target.files?.[0]); e.target.value = ""; }} className="sr-only" />
          </label>
          <button type="button" onClick={() => setPicking(true)} className={quiet}>Choose from files</button>
        </div>
        <p className="mt-2 text-muted">{uploads[kind].label}<span className="max-sm:hidden">. You can also drop it here.</span></p>
        <p role="status" className="font-semibold text-brick-deep">{error}</p>
      </div>

      {picking && (
        <Dialog title={`Choose a ${word}`} width="60rem" onClose={() => setPicking(false)}>
          <div className="p-5 sm:p-6">
            <FileGrid kind={kind} render={(f) => (
              <button type="button" onClick={() => { onChange(f.url, Math.max(1, Math.round(f.size / 1024))); setPicking(false); }} className={`w-full overflow-clip rounded-2xl bg-white text-left ring-inset transition hover:ring-navy ${kind === "pdf" ? "px-4 py-3" : ""} ${f.url === value ? "ring-3 ring-gold" : "ring-1 ring-line"}`}><FileFace kind={kind} file={f} /></button>
            )} />
          </div>
        </Dialog>
      )}
    </div>
  );
}
