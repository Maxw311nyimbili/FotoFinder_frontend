'use client';

import React, { useCallback, useState } from 'react';
import { Upload, X, Image as ImageIcon, FileImage, CheckCircle2 } from 'lucide-react';

interface UploadZoneProps {
  onImageSelected: (file: File) => void;
}

export function UploadZone({ onImageSelected }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        handleFile(file);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onImageSelected(file);
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={`
          relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 transition-all duration-150
          ${isDragging
            ? 'border-primary-500 bg-primary-50 shadow-md'
            : 'border-slate-300 bg-white hover:border-primary-400 hover:bg-slate-50'
          }
          ${preview ? 'border-solid border-slate-300 bg-slate-900' : 'border-dashed'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
        />

        {preview ? (
          <div className="relative h-full w-full">
            <img
              src={preview}
              alt="Preview"
              className="h-full w-full object-contain p-4"
            />
            <button
              onClick={clearImage}
              className="absolute right-4 top-4 flex items-center gap-2 rounded-lg bg-slate-900/90 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-900"
            >
              <X className="h-4 w-4" />
              Clear
            </button>
            <div className="absolute bottom-4 left-4 rounded-lg bg-slate-900/90 px-3 py-2">
              <div className="flex items-center gap-2 text-sm text-white">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
                <span>Image uploaded</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-6 p-8 text-center">
            {/* Upload Icon */}
            <div className={`rounded-xl p-5 transition-all ${isDragging ? 'bg-primary-100 scale-105' : 'bg-slate-100'}`}>
              <Upload className={`h-10 w-10 ${isDragging ? 'text-primary-600' : 'text-slate-400'}`} />
            </div>

            {/* Text */}
            <div className="space-y-3">
              <p className="text-lg font-semibold text-slate-900">
                {isDragging ? 'Drop your image here' : 'Drag and drop your image'}
              </p>
              <p className="text-sm text-slate-600">
                or click to browse from your computer
              </p>
            </div>

            {/* Divider */}
            <div className="flex w-full items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium text-slate-500">FORMATS</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* File Types */}
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">JPG</span>
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">PNG</span>
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">WebP</span>
            </div>

            {/* Size Limit */}
            <p className="text-xs text-slate-500">Max 10MB</p>
          </div>
        )}
      </div>
    </div>
  );
}
