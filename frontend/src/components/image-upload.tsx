"use client";
import { useRef, useState } from "react";
import { ImageUp } from "lucide-react";
import { request } from "@/lib/http";

export function ImageUpload({
  path,
  label,
  onUploaded,
}: {
  path: string;
  label: string;
  onUploaded: (image: { id: string; url: string }) => void;
}) {
  const [file, setFile] = useState<File | null>(null),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  const input = useRef<HTMLInputElement>(null);
  async function upload() {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setMessage("Choose an image up to 2 MB.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const data = new FormData();
      data.append("file", file);
      const image = await request<{ id: string; url: string }>(path, {
        method: "POST",
        body: data,
      });
      onUploaded(image);
      setMessage("Image uploaded. Embedded metadata was removed.");
      setFile(null);
      if (input.current) input.current.value = "";
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Image upload failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-4 md:col-span-2">
      <label className="label block">
        <span className="flex items-center gap-2">
          <ImageUp size={18} className="text-blue-700" /> {label}
        </span>
        <input
          ref={input}
          className="field file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-blue-700"
          type="file"
          aria-label={`Choose file for ${label.toLowerCase()}`}
          accept="image/png,image/jpeg,image/webp"
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null);
            setMessage("");
          }}
          disabled={busy}
        />
      </label>
      <p className="mt-2 text-xs text-slate-500">
        PNG, JPEG or WebP · 2 MB maximum · photos are normalized to at most 2048
        px and stored privately.
      </p>
      <button
        className="btn-secondary mt-3"
        type="button"
        disabled={!file || busy}
        onClick={upload}
      >
        {busy ? "Uploading image…" : label}
      </button>
      {message && (
        <p role="status" className="mt-2 text-sm">
          {message}
        </p>
      )}
    </div>
  );
}
