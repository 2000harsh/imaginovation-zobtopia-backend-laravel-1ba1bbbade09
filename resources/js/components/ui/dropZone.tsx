import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Images from '@/themes';

type DropzoneProps = {
  onFileAccepted: (file: File) => void;
  accept?: { [mime: string]: string[] }; // dynamic accept
  defaultFileName?: string; // optional default selected file
  resetKey?: number;
};

export default function Dropzone({
  onFileAccepted,
  accept = { 'text/csv': ['.csv'] },
  defaultFileName,
  resetKey,
}: DropzoneProps) {
  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    if (defaultFileName) {
      setFileName(defaultFileName);
    }
  }, [defaultFileName]);

  useEffect(() => {
    setFileName(null);
  }, [resetKey]);
  
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        onFileAccepted(file);
        setFileName(file.name);
      }
    },
    [onFileAccepted]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple: false,
  });

  return (
    <div className="flex flex-col items-center">
      <div
        {...getRootProps()}
        className={`bg-white border border-dashed rounded-xl w-full h-45 flex items-center justify-center text-gray-500 text-sm hover:border-gray-400 transition-colors ${
          isDragActive ? 'border-blue-500 bg-blue-50' : 'border-black'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-2">
          <img src={Images.Upload} alt="Upload" className="h-9 w-9 object-contain" />
          <p className="text-base text-[#767D89]">Drag & Drop your file here</p>
        </div>
      </div>

      {fileName && (
        <p className="mt-4 text-sm text-gray-700">
          Selected file: <span className="font-semibold">{fileName}</span>
        </p>
      )}
    </div>
  );
}
