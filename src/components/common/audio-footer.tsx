'use client';

import { Box } from '@mui/material';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

import './common.css';
import { useEffect, useRef, useState } from 'react';
import { useAudioContext } from '@/context/audio-context';
import H5AudioPlayer from 'react-h5-audio-player';

export default function AudioFooter() {
  const {
    audio,
    isPlaying,
    setIsPlaying,
    setSongIndex,
    numSongsOfAlbum,
    currentDuration,
  } = useAudioContext();
  const audioRef = useRef<H5AudioPlayer>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const tryPlay = async () => {
      if (isPlaying) {
        try {
          await audioRef.current?.audio?.current?.play();
        } catch {
          console.warn('Play warn');
        }
      } else {
        audioRef.current?.audio?.current?.pause();
      }
    };

    tryPlay();
  }, [isPlaying]);

  useEffect(() => {
    if (!audioRef.current?.audio?.current) return;

    audioRef.current.audio.current.currentTime = currentDuration;
  }, [isPlaying, currentDuration]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleNextSong = () => {
    setSongIndex((currentIndex) => {
      if (currentIndex >= numSongsOfAlbum - 1) return 0;

      return currentIndex + 1;
    });
  };

  const handlePrevSong = () => {
    setSongIndex((currentIndex) => {
      if (currentIndex <= 0) return numSongsOfAlbum - 1;

      return currentIndex - 1;
    });
  };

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
        showSkipControls
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onClickNext={handleNextSong}
        onClickPrevious={handlePrevSong}
        volume={0}
      />
    </Box>
  );
}
