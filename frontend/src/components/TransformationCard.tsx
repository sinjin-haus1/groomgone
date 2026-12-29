'use client';

import Link from 'next/link';
import { Box, Card, CardContent, Typography, Chip, IconButton, Tooltip } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

interface Transformation {
  id: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  videoUrl?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  viewCount: number;
  createdAt: string;
  template: string;
  hookText?: string;
}

interface TransformationCardProps {
  transformation: Transformation;
}

const statusColors: Record<string, 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'> = {
  pending: 'default',
  processing: 'info',
  completed: 'success',
  failed: 'error',
};

export default function TransformationCard({ transformation }: TransformationCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Card
      component={Link}
      href={`/video/${transformation.id}`}
      sx={{
        textDecoration: 'none',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(155, 93, 229, 0.2)',
        },
      }}
    >
      <CardContent sx={{ p: 0 }}>
        {/* Image Comparison */}
        <Box
          sx={{
            position: 'relative',
            height: 180,
            overflow: 'hidden',
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
            }}
          >
            {transformation.beforeImageUrl && (
              <Box
                component="img"
                src={transformation.beforeImageUrl}
                alt="Before"
                sx={{
                  width: '50%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRight: '2px solid #0d0d1a',
                }}
              />
            )}
            {transformation.afterImageUrl && (
              <Box
                component="img"
                src={transformation.afterImageUrl}
                alt="After"
                sx={{
                  width: '50%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            )}
          </Box>
          {/* Play overlay for completed videos */}
          {transformation.status === 'completed' && transformation.videoUrl && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                opacity: 0,
                transition: 'opacity 0.3s ease',
                '&:hover': { opacity: 1 },
              }}
            >
              <IconButton
                sx={{
                  backgroundColor: 'primary.main',
                  '&:hover': { backgroundColor: 'primary.dark' },
                }}
              >
                <PlayArrowIcon sx={{ color: 'white' }} />
              </IconButton>
            </Box>
          )}
          {/* Status badge */}
          <Box sx={{ position: 'absolute', top: 8, left: 8 }}>
            <Chip
              label={transformation.status}
              size="small"
              color={statusColors[transformation.status]}
              sx={{ fontWeight: 600, textTransform: 'capitalize' }}
            />
          </Box>
        </Box>

        {/* Info */}
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            {transformation.template.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Tooltip title="Views">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <VisibilityIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {transformation.viewCount.toLocaleString()}
                </Typography>
              </Box>
            </Tooltip>
            <Tooltip title="Created">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CalendarTodayIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {formatDate(transformation.createdAt)}
                </Typography>
              </Box>
            </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
