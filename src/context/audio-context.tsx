'use client';

import React, { createContext, useContext, useState } from 'react';

interface IAudioContext {
  audio: string | undefined;
  setAudio: (audio: string | undefined) => void;
}

const AudioContext = createContext<IAudioContext>({
  audio: undefined,
  setAudio: () => {},
});

export default function AudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [audio, setAudio] = useState<string | undefined>();

  return (
    <AudioContext.Provider value={{ audio, setAudio }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioContext() {
  return useContext(AudioContext);
}
