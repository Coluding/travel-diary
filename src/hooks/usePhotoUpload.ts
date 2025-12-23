import { useState } from 'react';
import { supabase, PHOTOS_BUCKET } from '../lib/supabase';

export function usePhotoUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadPhoto = async (file: File): Promise<string> => {
    setUploading(true);
    setProgress(0);

    try {
      // Compress image if needed (basic implementation)
      const compressedFile = await compressImage(file);

      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(PHOTOS_BUCKET)
        .upload(filePath, compressedFile);

      if (error) throw error;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(PHOTOS_BUCKET)
        .getPublicUrl(data.path);

      setProgress(100);
      return publicUrl;
    } catch (error) {
      console.error('Error uploading photo:', error);
      throw error;
    } finally {
      setUploading(false);
    }
  };

  const uploadMultiplePhotos = async (files: File[]): Promise<string[]> => {
    const urls: string[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const url = await uploadPhoto(files[i]);
      urls.push(url);
      setProgress(((i + 1) / files.length) * 100);
    }
    
    return urls;
  };

  return {
    uploadPhoto,
    uploadMultiplePhotos,
    uploading,
    progress,
  };
}

// Simple image compression
async function compressImage(file: File): Promise<File> {
  // If file is already small, return as is
  if (file.size < 1024 * 1024) { // Less than 1MB
    return file;
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;

        // Calculate new dimensions (max 1920px width)
        let width = img.width;
        let height = img.height;
        const maxWidth = 1920;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now(),
              });
              resolve(compressedFile);
            } else {
              resolve(file);
            }
          },
          'image/jpeg',
          0.85
        );
      };
    };
  });
}

