import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  IconButton,
  LinearProgress,
} from '@mui/material';
import { CloudUpload, Delete, Image as ImageIcon } from '@mui/icons-material';
import { Controller, Control, FieldErrors } from 'react-hook-form';

interface ImageUploadProps {
  name: string;
  control: Control<any>;
  errors: FieldErrors;
  label: string;
  accept?: string;
  maxSize?: number; // in MB
  aspectRatio?: string;
  preview?: boolean;
  disabled?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  name,
  control,
  errors,
  label,
  accept = 'image/*',
  maxSize = 5,
  aspectRatio = '1/1',
  preview = true,
  disabled = false,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const error = errors[name];
  const errorMessage = error?.message as string;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent, onChange: (file: File) => void) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.size <= maxSize * 1024 * 1024) {
        onChange(file);
        if (preview) {
          const reader = new FileReader();
          reader.onload = () => setPreviewUrl(reader.result as string);
          reader.readAsDataURL(file);
        }
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>, onChange: (file: File) => void) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size <= maxSize * 1024 * 1024) {
        onChange(file);
        if (preview) {
          const reader = new FileReader();
          reader.onload = () => setPreviewUrl(reader.result as string);
          reader.readAsDataURL(file);
        }
      }
    }
  };

  const removeImage = (onChange: (file: null) => void) => {
    onChange(null);
    setPreviewUrl(null);
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Box>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
            {label}
          </Typography>
          
          <Card
            sx={{
              border: dragActive ? '2px dashed #2563eb' : error ? '2px dashed #ef4444' : '2px dashed #d1d5db',
              backgroundColor: dragActive ? '#f0f9ff' : 'transparent',
              cursor: disabled ? 'not-allowed' : 'pointer',
              opacity: disabled ? 0.6 : 1,
            }}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={(e) => handleDrop(e, field.onChange)}
          >
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              {previewUrl ? (
                <Box>
                  <Box
                    sx={{
                      width: '100%',
                      maxWidth: 200,
                      height: 200,
                      margin: '0 auto 16px',
                      borderRadius: 2,
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <img
                      src={previewUrl}
                      alt="Preview"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                    <IconButton
                      onClick={() => removeImage(field.onChange)}
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        '&:hover': {
                          backgroundColor: 'rgba(0,0,0,0.7)',
                        },
                      }}
                      size="small"
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                  <Typography variant="body2" color="success.main">
                    Image uploaded successfully
                  </Typography>
                </Box>
              ) : (
                <Box>
                  <ImageIcon sx={{ fontSize: 48, color: 'grey.400', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    {dragActive ? 'Drop image here' : 'Upload Image'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Drag and drop an image here, or click to select
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Max size: {maxSize}MB
                  </Typography>
                  <Button
                    variant="contained"
                    component="label"
                    startIcon={<CloudUpload />}
                    disabled={disabled}
                    sx={{ mt: 2 }}
                  >
                    Choose File
                    <input
                      type="file"
                      hidden
                      accept={accept}
                      onChange={(e) => handleFileInput(e, field.onChange)}
                    />
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>

          {uploading && (
            <Box sx={{ mt: 1 }}>
              <LinearProgress />
              <Typography variant="caption" color="text.secondary">
                Uploading...
              </Typography>
            </Box>
          )}

          {errorMessage && (
            <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
              {errorMessage}
            </Typography>
          )}
        </Box>
      )}
    />
  );
};

export default ImageUpload;
