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

  songIndex: number;
  setSongIndex: React.Dispatch<React.SetStateAction<number>>;

  numSongsOfAlbum: number;
  setNumSongsOfAlbum: React.Dispatch<React.SetStateAction<number>>;

  currentDuration: number;
  setCurrentDuration: React.Dispatch<React.SetStateAction<number>>;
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
  songIndex: 0,
  setSongIndex: () => {},
  numSongsOfAlbum: 0,
  setNumSongsOfAlbum: () => {},
  currentDuration: 0,
  setCurrentDuration: () => {},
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
  const [songIndex, setSongIndex] = useState(0);
  const [numSongsOfAlbum, setNumSongsOfAlbum] = useState(0);
  const [currentDuration, setCurrentDuration] = useState(0);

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
        songIndex,
        setSongIndex,
        numSongsOfAlbum,
        setNumSongsOfAlbum,
        currentDuration,
        setCurrentDuration,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioContext() {
  return useContext(AudioContext);
}
