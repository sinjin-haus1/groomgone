'use client';

import { Box, IconButton, Tooltip } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import DownloadIcon from '@mui/icons-material/Download';
import { useState, useRef } from 'react';

interface VideoPlayerProps {
  src?: string;
  poster?: string;
}

export default function VideoPlayer({ src, poster }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const handleDownload = () => {
    if (src) {
      const link = document.createElement('a');
      link.href = src;
      link.download = 'groomgone-video.mp4';
      link.click();
    }
  };

  if (!src) {
    return (
      <Box
        sx={{
          width: '100%',
          aspectRatio: '9/16',
          maxHeight: 600,
          backgroundColor: 'rgba(155, 93, 229, 0.1)',
          border: '2px dashed rgba(155, 93, 229, 0.3)',
          borderRadius: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 24 24"
          sx={{ width: 64, height: 64, color: 'text.secondary', opacity: 0.5 }}
        >
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"
          />
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 400,
        mx: 'auto',
        borderRadius: 3,
        overflow: 'hidden',
        backgroundColor: '#000',
        boxShadow: '0 8px 32px rgba(155, 93, 229, 0.3)',
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        style={{
          width: '100%',
          aspectRatio: '9/16',
          maxHeight: 600,
          objectFit: 'cover',
        }}
        onEnded={() => setPlaying(false)}
        playsInline
      />

      {/* Controls overlay */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
      >
        <Tooltip title={playing ? 'Pause' : 'Play'}>
          <IconButton
            onClick={togglePlay}
            sx={{ color: 'white', backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            {playing ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>
        </Tooltip>
        <Tooltip title={muted ? 'Unmute' : 'Mute'}>
          <IconButton
            onClick={toggleMute}
            sx={{ color: 'white', backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            {muted ? <VolumeOffIcon /> : <VolumeUpIcon />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Fullscreen">
          <IconButton
            onClick={handleFullscreen}
            sx={{ color: 'white', backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            <FullscreenIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Download">
          <IconButton
            onClick={handleDownload}
            sx={{ color: 'white', backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            <DownloadIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}
