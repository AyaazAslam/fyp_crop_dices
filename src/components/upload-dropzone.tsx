"use client";

import { ChangeEvent, DragEvent, useRef, useState } from "react";

export function UploadDropzone({
  onFilesSelected,
  accept = "image/*",
  helperText,
  multiple = false,
}: {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  helperText?: string;
  multiple?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [hover, setHover] = useState(false);

  const emit = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    onFilesSelected(multiple ? files : [files[0]]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setHover(false);
    emit(event.dataTransfer.files);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    emit(event.target.files);
    event.target.value = "";
  };

  const openPicker = () => inputRef.current?.click();

  return (
    <div
      role="button"
      tabIndex={0}
      onDragOver={(event) => {
        event.preventDefault();
        setHover(true);
      }}
      onDragLeave={() => setHover(false)}
      onDrop={handleDrop}
      onClick={openPicker}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openPicker();
        }
      }}
      className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition ${
        hover
          ? "border-emerald-400 bg-emerald-500/10"
          : "border-slate-700 bg-slate-950/70 hover:border-slate-500"
      }`}
    >
      <p className="text-sm font-semibold text-slate-200">
        {multiple ? "Drag and drop images, or click to upload many" : "Drag and drop, or click to upload"}
      </p>
      {helperText ? (
        <p className="mt-1 text-xs text-slate-400">{helperText}</p>
      ) : null}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onClick={(event) => event.stopPropagation()}
        onChange={handleChange}
        className="absolute h-0 w-0 opacity-0"
      />
    </div>
  );
}
