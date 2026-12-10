"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Upload, ClipboardPaste, X, Star, Loader2, Plus, Image as ImageIcon } from "lucide-react";

interface ImageManagerProps {
  images: string[];
  onChange: (next: string[]) => void;
}

/**
 * Redimensiona y comprime una imagen en el navegador (máx. 1200px, WebP/JPEG)
 * para mantener peso liviano (~50-150 KB) y carga rápida.
 */
async function compressImageToDataUrl(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("No se pudo leer la imagen"));
      el.src = objectUrl;
    });

    const maxSide = 1200;
    let { width, height } = img;
    if (width > maxSide || height > maxSide) {
      const ratio = Math.min(maxSide / width, maxSide / height);
      width = Math.max(1, Math.round(width * ratio));
      height = Math.max(1, Math.round(height * ratio));
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas no disponible");

    ctx.drawImage(img, 0, 0, width, height);

    // WebP mantiene transparencia y ofrece excelente compresión; fallback a JPEG.
    let dataUrl = canvas.toDataURL("image/webp", 0.84);
    if (!dataUrl.startsWith("data:image/webp")) {
      dataUrl = canvas.toDataURL("image/jpeg", 0.84);
    }

    // Si aún supera ~600 KB en base64, reducimos un poco la calidad.
    if (dataUrl.length > 800_000) {
      dataUrl = canvas.toDataURL("image/jpeg", 0.72);
    }

    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function ImageManager({ images, onChange }: ImageManagerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [manualUrl, setManualUrl] = useState("");

  const imagesRef = useRef(images);
  imagesRef.current = images;

  const uploadFiles = useCallback(
    async (files: File[]) => {
      const imageFiles = files.filter((f) => f.type.startsWith("image/"));
      if (imageFiles.length === 0) return;

      setError("");
      setUploading(true);
      const uploadedUrls: string[] = [];

      try {
        for (const file of imageFiles) {
          const dataUrl = await compressImageToDataUrl(file);
          const res = await fetch("/api/admin/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ dataUrl }),
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok || !json?.url) {
            throw new Error(json?.error || "Error al subir la imagen");
          }
          uploadedUrls.push(json.url);
        }

        if (uploadedUrls.length > 0) {
          onChange([...imagesRef.current, ...uploadedUrls]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al subir la imagen");
      } finally {
        setUploading(false);
      }
    },
    [onChange]
  );

  // Permite pegar (Ctrl + V) una imagen desde cualquier lugar mientras el modal está abierto.
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      const files: File[] = [];
      for (const item of Array.from(items)) {
        if (item.kind === "file" && item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) files.push(file);
        }
      }

      if (files.length > 0) {
        e.preventDefault();
        void uploadFiles(files);
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [uploadFiles]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = "";
    if (list.length > 0) void uploadFiles(list);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const list = e.dataTransfer.files ? Array.from(e.dataTransfer.files) : [];
    if (list.length > 0) void uploadFiles(list);
  };

  const removeAt = (idx: number) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  const makePrimary = (idx: number) => {
    if (idx === 0) return;
    const chosen = images[idx];
    onChange([chosen, ...images.filter((_, i) => i !== idx)]);
  };

  const addManualUrl = () => {
    const clean = manualUrl.trim();
    if (!clean) return;
    if (!images.includes(clean)) {
      onChange([...images, clean]);
    }
    setManualUrl("");
  };

  return (
    <div className="space-y-3">
      {/* Zona de subida / arrastrar / pegar */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && fileInputRef.current?.click()}
        className={`relative rounded-xl border-2 border-dashed p-4 text-center cursor-pointer transition-all ${
          dragging
            ? "border-primary-500 bg-primary-50"
            : "border-slate-300 bg-slate-50 hover:border-primary-400 hover:bg-slate-100/70"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />

        {uploading ? (
          <div className="flex items-center justify-center gap-2 py-2 text-xs font-bold text-primary-700">
            <Loader2 className="h-4 w-4 animate-spin" />
            Optimizando y subiendo imagen...
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="flex items-center justify-center gap-2 text-navy-950 font-bold text-xs">
              <Upload className="h-4 w-4 text-primary-600" />
              <span>Subir desde la computadora o arrastrar aquí</span>
            </div>
            <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
              <ClipboardPaste className="h-3.5 w-3.5 text-slate-400" />
              <span>
                También podés <strong>pegar una imagen (Ctrl + V)</strong> directo desde el portapapeles
              </span>
            </p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      {/* Galería de imágenes actuales */}
      {images.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {images.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className={`group relative aspect-square rounded-xl border bg-white overflow-hidden flex items-center justify-center p-1.5 ${
                idx === 0 ? "border-primary-500 ring-2 ring-primary-500/20" : "border-slate-200"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Imagen ${idx + 1}`}
                className="max-h-full max-w-full object-contain"
              />

              {idx === 0 ? (
                <span className="absolute bottom-1 left-1 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-navy-950/85 text-white">
                  Principal
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => makePrimary(idx)}
                  title="Usar como imagen principal"
                  className="absolute bottom-1 left-1 p-1 rounded-md bg-white/90 hover:bg-primary-600 text-slate-600 hover:text-white shadow-xs opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Star className="h-3 w-3" />
                </button>
              )}

              <button
                type="button"
                onClick={() => removeAt(idx)}
                title="Quitar imagen"
                className="absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white shadow-xs hover:bg-red-700"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 text-[11px] text-slate-400 px-1">
          <ImageIcon className="h-3.5 w-3.5" />
          <span>Todavía no hay imágenes cargadas para este producto.</span>
        </div>
      )}

      {/* Opción manual por ruta/URL */}
      <div className="flex gap-2">
        <input
          type="text"
          value={manualUrl}
          onChange={(e) => setManualUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addManualUrl();
            }
          }}
          placeholder="O agregá una ruta / URL manualmente (/productos/...)"
          className="admin-input flex-1 text-xs"
        />
        <button
          type="button"
          onClick={addManualUrl}
          disabled={!manualUrl.trim()}
          className="inline-flex items-center gap-1 px-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" /> Agregar
        </button>
      </div>
    </div>
  );
}
