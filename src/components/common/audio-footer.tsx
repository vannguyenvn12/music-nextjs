'use client';

import { Box } from '@mui/material';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

import './common.css';
import { useEffect, useState } from 'react';

export default function AudioFooter() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        background: '#000',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        width: '100%',

        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <AudioPlayer
        style={{
          width: 700,
        }}
        layout='stacked-reverse'
        autoPlay
        src='http://localhost:5001/audio/audioFile-1731692155951-376380711.mp3'
        onPlay={() => console.log('onPlay')}
        volume={0.2}
      />
    </Box>
  );
}
