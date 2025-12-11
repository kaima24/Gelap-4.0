
import React, { useRef } from 'react';
import { ImageFile } from '../types';
import { UploadIcon } from './IconComponents';

interface ImageUploaderProps {
  title: string;
  onImageUpload: (file: File) => void;
  uploadedImage: ImageFile | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ title, onImageUpload, uploadedImage }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageUpload(event.target.files[0]);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="group">
      <label className="block text-xs font-medium text-foreground mb-2">{title}</label>
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      <button
        onClick={handleClick}
        className={`w-full h-32 relative rounded-lg border-2 border-dashed transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background overflow-hidden
          ${uploadedImage 
            ? 'border-border bg-muted/50' 
            : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50'
          }`}
      >
        {uploadedImage ? (
           <>
            <img 
              src={uploadedImage.preview} 
              alt="Uploaded" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" 
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium border border-border">Change</div>
            </div>
           </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground group-hover:text-foreground transition-colors">
            <UploadIcon className="h-6 w-6 mb-2" />
            <span className="text-xs font-medium">Click to upload</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default ImageUploader;
