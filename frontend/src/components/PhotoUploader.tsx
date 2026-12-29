'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Box, Typography, CircularProgress, alpha } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

interface PhotoUploaderProps {
  label: string;
  onFileSelect: (file: File) => void;
  preview?: string | null;
  acceptedTypes?: string;
}

export default function PhotoUploader({
  label,
  onFileSelect,
  preview,
  acceptedTypes = 'image/jpeg,image/png,image/webp',
}: PhotoUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [localPreview, setLocalPreview] = useState<string | null>(preview || null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        setLoading(true);
        const reader = new FileReader();
        reader.onload = () => {
          setLocalPreview(reader.result as string);
          setLoading(false);
          onFileSelect(file);
        };
        reader.readAsDataURL(file);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedTypes.split(',').reduce((acc, type) => {
      acc[type.trim()] = [];
      return acc;
    }, {} as Record<string, string[]>),
    maxFiles: 1,
  });

  const displayPreview = localPreview || preview;

  return (
    <Box
      {...getRootProps()}
      sx={{
        border: '2px dashed',
        borderColor: isDragActive ? 'primary.main' : 'rgba(155, 93, 229, 0.3)',
        borderRadius: 3,
        p: 4,
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        backgroundColor: isDragActive
          ? alpha('#9b5de5', 0.1)
          : 'rgba(155, 93, 229, 0.05)',
        '&:hover': {
          borderColor: 'primary.main',
          backgroundColor: alpha('#9b5de5', 0.1),
        },
        minHeight: 200,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <input {...getInputProps()} />
      {loading ? (
        <CircularProgress sx={{ color: 'primary.main' }} />
      ) : displayPreview ? (
        <Box sx={{ position: 'relative', width: '100%' }}>
          <Box
            component="img"
            src={displayPreview}
            alt={label}
            sx={{
              maxWidth: '100%',
              maxHeight: 300,
              borderRadius: 2,
              objectFit: 'cover',
            }}
          />
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              mt: 2,
              color: 'text.secondary',
            }}
          >
            Click or drag to replace
          </Typography>
        </Box>
      ) : (
        <>
          <CloudUploadIcon
            sx={{
              fontSize: 64,
              color: isDragActive ? 'primary.main' : 'text.secondary',
              mb: 2,
            }}
          />
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            {label}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Drag & drop or click to upload
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1 }}>
            JPG, PNG, WebP up to 10MB
          </Typography>
        </>
      )}
    </Box>
  );
}
