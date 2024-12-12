'use client';

import {
  useWavesurferInstance,
  useWavesurferState,
} from '@/libs/hooks/wavesurfer';
import { Button } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';

export default function SongDetail() {
  const waveformRef = useRef<HTMLDivElement>(null);
  const [gradient, setGradient] = useState<CanvasGradient>();
  const [progressGradient, setProgressGradient] = useState<CanvasGradient>();

  const wavesurfer = useWavesurferInstance(waveformRef, {
    waveColor: gradient,
    progressColor: progressGradient,
    barWidth: 2,
    url: 'http://localhost:5001/audio/audioFile-1731692155951-376380711.mp3',
  });

  const { isPlaying } = useWavesurferState(wavesurfer);

  const onPlayPause = useCallback(() => {
    wavesurfer?.playPause();
  }, [wavesurfer]);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    // Define the waveform gradient
    const gradient = ctx!.createLinearGradient(0, 0, 0, canvas.height * 1.35);
    gradient.addColorStop(0, '#656666'); // Top color
    gradient.addColorStop((canvas.height * 0.7) / canvas.height, '#656666'); // Top color
    gradient.addColorStop((canvas.height * 0.7 + 1) / canvas.height, '#ffffff'); // White line
    gradient.addColorStop((canvas.height * 0.7 + 2) / canvas.height, '#ffffff'); // White line
    gradient.addColorStop((canvas.height * 0.7 + 3) / canvas.height, '#B1B1B1'); // Bottom color
    gradient.addColorStop(1, '#B1B1B1'); // Bottom color

    // Define the progress gradient
    const progressGradient = ctx!.createLinearGradient(
      0,
      0,
      0,
      canvas.height * 1.35
    );
    progressGradient.addColorStop(0, '#EE772F'); // Top color
    progressGradient.addColorStop(
      (canvas.height * 0.7) / canvas.height,
      '#EB4926'
    ); // Top color
    progressGradient.addColorStop(
      (canvas.height * 0.7 + 1) / canvas.height,
      '#ffffff'
    ); // White line
    progressGradient.addColorStop(
      (canvas.height * 0.7 + 2) / canvas.height,
      '#ffffff'
    ); // White line
    progressGradient.addColorStop(
      (canvas.height * 0.7 + 3) / canvas.height,
      '#F6B094'
    ); // Bottom color
    progressGradient.addColorStop(1, '#F6B094'); // Bottom color

    setGradient(gradient);
    setProgressGradient(progressGradient);
  }, []);

  return (
    <>
      <div id='waveform' ref={waveformRef}>
        Song Detail Page
      </div>
      <Button variant='contained' onClick={onPlayPause}>
        {isPlaying ? 'Pause' : 'Play'}
      </Button>
    </>
  );
}
