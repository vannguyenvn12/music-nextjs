'use client';

import { Box } from '@mui/material';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

import './common.css';
import { useEffect, useRef, useState } from 'react';
import { useAudioContext } from '@/context/audio-context';
import H5AudioPlayer from 'react-h5-audio-player';

export default function AudioFooter() {
  const { audio, isPlaying, setIsPlaying } = useAudioContext();
  const audioRef = useRef<H5AudioPlayer>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isPlaying) audioRef.current?.audio?.current?.play();
    if (!isPlaying) audioRef.current?.audio?.current?.pause();
  }, [isPlaying]);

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
        ref={audioRef}
        src={audio}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        volume={0}
      />
    </Box>
  );
}
