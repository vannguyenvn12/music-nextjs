'use client';

import { Box } from '@mui/material';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

import './common.css';

export default function AudioFooter() {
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
        src='http://example.com/audio.mp3'
        onPlay={() => console.log('onPlay')}
      />
    </Box>
  );
}
