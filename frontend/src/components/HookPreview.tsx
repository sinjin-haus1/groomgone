'use client';

import { Box, Typography, IconButton, Tooltip, Skeleton } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

interface HookPreviewProps {
  hookText?: string;
  loading?: boolean;
}

export default function HookPreview({ hookText, loading }: HookPreviewProps) {
  const handleCopy = () => {
    if (hookText) {
      navigator.clipboard.writeText(hookText);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          backgroundColor: 'rgba(155, 93, 229, 0.1)',
          border: '1px solid rgba(155, 93, 229, 0.3)',
          borderRadius: 3,
          p: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <AutoAwesomeIcon sx={{ color: 'primary.main' }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            AI Viral Hook
          </Typography>
        </Box>
        <Skeleton variant="text" width="100%" height={24} />
        <Skeleton variant="text" width="80%" height={24} />
        <Skeleton variant="text" width="60%" height={24} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: 'rgba(155, 93, 229, 0.1)',
        border: '1px solid rgba(155, 93, 229, 0.3)',
        borderRadius: 3,
        p: 3,
        position: 'relative',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AutoAwesomeIcon sx={{ color: 'primary.main' }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            AI Viral Hook
          </Typography>
        </Box>
        {hookText && (
          <Tooltip title="Copy to clipboard">
            <IconButton size="small" onClick={handleCopy}>
              <ContentCopyIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Box>
      {hookText ? (
        <Typography
          variant="body1"
          sx={{
            fontWeight: 500,
            lineHeight: 1.6,
            color: hookText ? 'text.primary' : 'text.secondary',
            fontStyle: hookText ? 'normal' : 'italic',
          }}
        >
          {hookText}
        </Typography>
      ) : (
        <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
          Upload photos and select a template to generate your viral hook...
        </Typography>
      )}
    </Box>
  );
}
