'use client';

import React, { createContext, useContext, useState } from 'react';

interface IAudioContext {
  audio: string | undefined;
  setAudio: (audio: string | undefined) => void;
  isPlaying: boolean;
  setIsPlaying: (isPlaying: boolean) => void;
  currentSongId: string | undefined;
  setCurrentSongId: (currentSongId: string | undefined) => void;
  currentAlbumId: string | undefined;
  setCurrentAlbumId: (albumId: string | undefined) => void;
}

const AudioContext = createContext<IAudioContext>({
  audio: undefined,
  setAudio: () => {},
  isPlaying: false,
  setIsPlaying: () => {},
  currentSongId: undefined,
  setCurrentSongId: () => {},
  currentAlbumId: undefined,
  setCurrentAlbumId: () => {},
});

export default function AudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [audio, setAudio] = useState<string | undefined>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongId, setCurrentSongId] = useState<string | undefined>();
  const [currentAlbumId, setCurrentAlbumId] = useState<string | undefined>();

  return (
    <AudioContext.Provider
      value={{
        audio,
        setAudio,
        isPlaying,
        setIsPlaying,
        currentSongId,
        setCurrentSongId,
        currentAlbumId,
        setCurrentAlbumId,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioContext() {
  return useContext(AudioContext);
}
