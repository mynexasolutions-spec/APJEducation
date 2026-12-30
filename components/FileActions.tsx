import Icon from "./Icon";

/** Open and download buttons for a PDF. */
export default function FileActions({ file, title }: { file: string; title: string }) {
  return (
    <div className="grid shrink-0 grid-cols-2 gap-2">
      <a href={file} target="_blank" rel="noopener" className="btn-quiet px-3" aria-label={`View ${title} (opens in a new tab)`}>
        <Icon name="eye" /> View
      </a>
      <a href={file.startsWith("https://") ? `${file}?ik-attachment=true` : file} download className="btn-main px-3" aria-label={`Download ${title}`}>
        <Icon name="download" /> Download
      </a>
    </div>
  );
}
