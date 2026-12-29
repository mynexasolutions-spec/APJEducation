/** Marks content made for the preview, so nobody mistakes it for the real thing. */
export default function SampleTag() {
  return (
    <span className="inline-block rounded-sm border border-brick/40 bg-[#fdf3ee] px-1.5 text-sm font-semibold leading-5 text-brick-deep">
      Sample
    </span>
  );
}
