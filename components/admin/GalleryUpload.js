'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function GalleryUpload({ onUpload, currentImages = [] }) {
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState(currentImages);

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const uploadedUrls = [];

    for (const file of files) {
      const formData = new FormData();
      formData.append('image', file);

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();
        if (data.success) {
          uploadedUrls.push(data.imageUrl);
        }
      } catch (error) {
        console.error('Upload error:', error);
      }
    }

    const newImages = [...images, ...uploadedUrls];
    setImages(newImages);
    onUpload(newImages);
    setUploading(false);
  };

  const handleRemove = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    onUpload(newImages);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div key={index} className="relative group">
            <div className="aspect-square border rounded-lg overflow-hidden">
              <img 
                src={image} 
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center space-x-4">
        <input
          type="file"
          accept="image/jpeg,image/png,image/jpg"
          onChange={handleUpload}
          multiple
          className="hidden"
          id="gallery-upload"
        />
        <label
          htmlFor="gallery-upload"
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md cursor-pointer hover:bg-gray-200"
        >
          {uploading ? 'Uploading...' : 'Add Images'}
        </label>
        <span className="text-sm text-gray-500">
          JPEG, JPG, PNG only (multiple files allowed)
        </span>
      </div>
    </div>
  );
}