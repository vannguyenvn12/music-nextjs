'use client';

import { useEffect } from 'react';
import WaveSurfer from 'wavesurfer.js';

export default function SongDetail() {
  useEffect(() => {
    const wavesurfer = WaveSurfer.create({
      container: document.getElementById('waveform')!,
      waveColor: 'rgb(200, 0, 200)',
      progressColor: 'rgb(100, 0, 100)',
      url: 'http://localhost:5001/audio/audioFile-1731692155951-376380711.mp3',
    });

    wavesurfer.on('click', () => {
      wavesurfer.play();
    });
  }, []);

  return <div id='waveform'>Song Detail Page</div>;
}
