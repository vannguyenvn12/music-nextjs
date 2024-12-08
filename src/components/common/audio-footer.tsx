'use client';

import { Box } from '@mui/material';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

import './common.css';
import { useEffect, useState } from 'react';
import { useAudioContext } from '@/context/audio-context';

export default function AudioFooter() {
  const { audio } = useAudioContext();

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
        src={audio}
        onPlay={() => console.log('onPlay')}
        volume={0}
      />
    </Box>
  );
}
