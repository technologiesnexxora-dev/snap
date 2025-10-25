import React, { useState, useCallback } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageChange: (file: File | null) => void;
  imagePreview: string | null;
}

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024; // 4MB

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageChange, imagePreview }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): boolean => {
    if (!file.type.startsWith('image/')) {
      setError('Invalid file type. Please upload a PNG, JPG, or WEBP file.');
      return false;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError(`File is too large. Maximum size is ${MAX_FILE_SIZE_BYTES / 1024 / 1024}MB.`);
      return false;
    }
    setError(null);
    return true;
  };

  const handleFile = useCallback((file: File | undefined | null) => {
    if (file && validateFile(file)) {
      onImageChange(file);
    } else {
      onImageChange(null);
    }
  }, [onImageChange]);

  const handleDrag = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
      setError(null);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  }, [handleFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
    e.target.value = ''; // Allow re-selecting the same file
  };

  const handleRemoveImage = () => {
    onImageChange(null);
    setError(null);
  };

  return (
    <div className="w-full">
      {imagePreview ? (
        <div className="relative group">
          <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover rounded-xl" />
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
            <button
              onClick={handleRemoveImage}
              className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Remove Image
            </button>
          </div>
        </div>
      ) : (
        <>
          <label
            htmlFor="file-upload"
            className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl cursor-pointer transition-colors duration-300 ${
              isDragging
                ? 'border-violet-500 bg-violet-900/20'
                : error
                ? 'border-red-500 bg-red-900/20'
                : 'border-slate-600 bg-slate-900/50 hover:border-slate-500'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              <UploadIcon
                className={`w-10 h-10 mb-3 transition-colors ${
                  isDragging ? 'text-violet-400' : error ? 'text-red-400' : 'text-gray-400'
                }`}
              />
              <p className="mb-2 text-sm text-gray-400">
                <span className="font-semibold text-violet-400">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG, WEBP (max. 4MB)</p>
            </div>
            <input id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
          </label>
          {error && <p className="mt-2 text-sm text-red-400 text-center">{error}</p>}
        </>
      )}
    </div>
  );
};