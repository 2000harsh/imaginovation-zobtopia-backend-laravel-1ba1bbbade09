import { cn } from "@/lib/utils";
import Images from "@/themes";
import React, { useEffect, useState } from "react";

const ImageUploader2 = ({
  onFileChange,
  error,
  initialImage,
  className,
}: {
  onFileChange: (file: File) => void;
  error?: string;
  initialImage?: string | null;
  className?:any;
}) => {
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    if (initialImage) {
      setImage(initialImage);
    }
  }, [initialImage]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
      onFileChange(file);
    }
  };

  return (
    <div className={cn("flex flex-col w-full",className)}>
      <div className="relative w-full h-[100px] border-2 border-dashed border-black rounded-2xl flex items-center justify-center cursor-pointer hover:border-gray-500 transition">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />

        {!image ? (
          <div className="flex flex-col items-center">
            <img src={Images.Upload} alt="Upload" className="h-6 w-6 mb-1" />
            <p className="text-sm text-gray-400">Upload Image</p>
          </div>
        ) : (
          <img
            src={image}
            alt="Preview"
            className="h-full w-full object-cover rounded-2xl"
          />
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600 text-center">{error}</p>
      )}
    </div>
  );
};

export default ImageUploader2;
