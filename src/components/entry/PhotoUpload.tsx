import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PhotoUploadProps {
  onPhotosSelected: (files: File[]) => void;
  existingPhotos?: string[];
  onRemoveExisting?: (index: number) => void;
}

export function PhotoUpload({ onPhotosSelected, existingPhotos = [], onRemoveExisting }: PhotoUploadProps) {
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Create preview URLs
    const urls = acceptedFiles.map(file => URL.createObjectURL(file));
    setPreviewUrls(prev => [...prev, ...urls]);
    
    onPhotosSelected(acceptedFiles);
  }, [onPhotosSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    multiple: true,
  });

  const removePreview = (index: number) => {
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors bg-white/50 backdrop-blur-sm ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-primary-200 hover:border-primary-400 hover:bg-primary-50/50'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="w-12 h-12 mx-auto mb-4 text-primary-400" />
        {isDragActive ? (
          <p className="text-primary-600 font-medium">Fotos hier ablegen...</p>
        ) : (
          <div>
            <p className="text-primary-700 font-medium mb-1">
              Fotos hochladen
            </p>
            <p className="text-sm text-primary-500">
              Klicken oder Fotos hierher ziehen
            </p>
          </div>
        )}
      </div>

      {/* Preview Grid */}
      {(existingPhotos.length > 0 || previewUrls.length > 0) && (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
          <AnimatePresence>
            {/* Existing photos */}
            {existingPhotos.map((url, index) => (
              <motion.div
                key={`existing-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative aspect-square group"
              >
                <img
                  src={url}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
                {onRemoveExisting && (
                  <button
                    onClick={() => onRemoveExisting(index)}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            ))}

            {/* New photo previews */}
            {previewUrls.map((url, index) => (
              <motion.div
                key={`preview-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative aspect-square group"
              >
                <img
                  src={url}
                  alt={`Vorschau ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  onClick={() => removePreview(index)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {previewUrls.length === 0 && existingPhotos.length === 0 && (
        <div className="text-center py-8 text-primary-400">
          <ImageIcon className="w-12 h-12 mx-auto mb-2" />
          <p className="text-sm">Noch keine Fotos</p>
        </div>
      )}
    </div>
  );
}

