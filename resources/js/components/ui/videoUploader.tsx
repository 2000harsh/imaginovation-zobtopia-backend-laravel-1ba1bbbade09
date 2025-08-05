import { Label } from "@/components/ui/label";
import InputError from "@/components/input-error";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

type VideoUploadProps = {
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  previewUrl?: string | null;
};

export default function VideoUpload({ value, onChange, error, previewUrl }: VideoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (value) {
      const url = URL.createObjectURL(value);
      setPreview(url);

      // Cleanup URL.createObjectURL to avoid memory leaks
      return () => URL.revokeObjectURL(url);
    } else if (previewUrl) {
      setPreview(`${previewUrl}`);
    } else {
      setPreview(null);
    }
  }, [value, previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onChange(file);
  };

  const handleRemove = () => {
    onChange(null);
    setPreview(null);
  };

  return (
    <div>
      <Label htmlFor="tutorial" className="mb-2 block text-black font-medium">
        Attached Video
      </Label>

      {preview ? (
        <div className="relative w-full max-w-md overflow-hidden rounded-3xl">
          <video src={preview} className="w-full rounded-3xl" controls />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 p-1 bg-white rounded-full shadow"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>
      ) : (
        <label
          htmlFor="tutorial"
          className="flex items-center justify-center w-full h-36 border-2 border-dashed border-black rounded-3xl cursor-pointer text-center text-[#C0C0C0]"
        >
          <div className="flex flex-col items-center justify-center">
            <svg
              className="w-6 h-6 mb-2"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v8m0-8l-4 4m4-4l4 4M4 12V8a4 4 0 014-4h8a4 4 0 014 4v4"
              />
            </svg>
            Upload Video
          </div>
          <input
            id="tutorial"
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}

      <InputError message={error} className="mt-2" />
    </div>
  );
}
