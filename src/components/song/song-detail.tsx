'use client';

import {
  useWavesurferInstance,
  useWavesurferState,
} from '@/libs/hooks/wavesurfer';
import { Button } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import './song-detail.css';
import { formatTime } from '@/libs/common/convertToMinute';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import { useAudioContext } from '@/context/audio-context';

interface ISongDetailProps {
  audio: string;
}

export default function SongDetail({ audio }: ISongDetailProps) {
  const { setIsPlaying, setAudio, setCurrentDuration } = useAudioContext();

  const waveformRef = useRef<HTMLDivElement>(null);
  const [gradient, setGradient] = useState<CanvasGradient>();
  const [progressGradient, setProgressGradient] = useState<CanvasGradient>();

  const wavesurfer = useWavesurferInstance(waveformRef, {
    waveColor: gradient,
    progressColor: progressGradient,
    barWidth: 2,
    url: audio,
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

  useEffect(() => {
    const timeEl = document.querySelector('#time');
    const durationEl = document.querySelector('#duration');

    if (!wavesurfer || !timeEl || !durationEl) return;

    wavesurfer.on(
      'decode',
      (duration) => (durationEl.textContent = formatTime(duration))
    );
    wavesurfer.on('timeupdate', (currentTime) => {
      timeEl.textContent = formatTime(currentTime);
    });

    const hover = document.getElementById('hover');
    const waveform = document.getElementById('waveform');

    if (!waveform || !hover) return;

    waveform.addEventListener(
      'pointermove',
      (e) => (hover.style.width = `${e.offsetX}px`)
    );

    setIsPlaying(isPlaying);
    setAudio(audio);

    wavesurfer.on('interaction', () => {
      wavesurfer.once('timeupdate', (currentTime) => {
        setCurrentDuration(currentTime);
      });
    });
  }, [isPlaying]);

  return (
    <>
      <Button variant='contained' onClick={onPlayPause}>
        {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
      </Button>
      <div id='waveform' ref={waveformRef}>
        <div id='time'>0:00</div>
        <div id='duration'>0:00</div>
        <div id='hover'></div>
      </div>
    </>
  );
}
