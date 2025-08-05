import Images from "@/themes";
import React, { useEffect, useState } from "react";

const ImageUploader = ({
  onFileChange,
  error,
  initialImage,
}: {
  onFileChange: (file: File) => void;
  error?: string;
  initialImage?: string | null;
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
    <div className="flex flex-col">
      {image ? (
        <div className="relative">
          <div className="w-75 h-75">
            <img src={image} alt="Uploaded" className="w-full h-full rounded-3xl object-cover" />
          </div>
          <label className="absolute max-w-40 w-full bg-white py-3 px-4 rounded-full bottom-4 left-1/2 -translate-x-1/2 text-sm font-semibold text-blue-600 cursor-pointer transition-opacity duration-200">
            <div className="flex items-center gap-2">
              <img src={Images.camera} className="w-5 h-5 object-contain"/>
              <span className="text-sm text-black font-semibold font-teachers">Change Profile</span>
            </div>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden bg-white" />
          </label>
        </div>
      ) : (
        <div className="relative p-0 w-75 h-75 border-4 border-dashed rounded-3xl flex">
          <label className="text-center text-sm text-text font-normal flex-1 flex flex-col items-center justify-center w-full">
            Upload Image
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
        </div>
      )}

      {error && (
        <p className="mt-2 text-sm text-red-600 text-center">{error}</p>
      )}
    </div>
  );
};

export default ImageUploader;
