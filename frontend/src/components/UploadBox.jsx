import { useRef } from "react";

export default function UploadBox({ previewUrl, file, analyzing, onFileSelect, onClear }) {
  const inputRef = useRef(null);

  function chooseFile() {
    if (!analyzing) inputRef.current?.click();
  }

  return (
    <div className="glass-card soft-shadow rounded-3xl p-5">
      <button
        type="button"
        onClick={chooseFile}
        disabled={analyzing}
        className="group relative flex min-h-[360px] w-full items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-outline-variant/70 bg-white text-center transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-70"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          className="hidden"
          onChange={(event) => onFileSelect(event.target.files?.[0])}
        />

        {previewUrl && file?.type.startsWith("image") && (
          <img src={previewUrl} alt="Uploaded preview" className="h-full max-h-[420px] w-full object-contain" />
        )}

        {previewUrl && file?.type.startsWith("video") && (
          <video src={previewUrl} controls className="h-full max-h-[420px] w-full object-contain" />
        )}

        {!previewUrl && (
          <div className="px-6">
            <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-surface-container text-3xl text-primary">
              ↑
            </div>
            <h2 className="font-display text-2xl font-bold">Upload image or video</h2>
            <p className="mt-3 text-on-surface-variant">Drag-style flow preserved: choose media and SecureVision starts analysis automatically.</p>
            <p className="mt-4 text-sm font-semibold text-primary">Supported: JPG, PNG, WEBP, MP4, MOV, AVI</p>
          </div>
        )}

        {analyzing && (
          <div className="absolute inset-0 grid place-items-center bg-white/80 backdrop-blur-sm">
            <div className="rounded-2xl bg-white px-6 py-4 font-bold text-primary shadow-xl">Analyzing media...</div>
          </div>
        )}
      </button>

      {previewUrl && (
        <button
          type="button"
          onClick={onClear}
          disabled={analyzing}
          className="mt-4 rounded-full bg-surface-container px-5 py-2 text-sm font-bold text-primary transition hover:bg-surface-container-high disabled:opacity-60"
        >
          Remove preview
        </button>
      )}
    </div>
  );
}
