'use client';

import { createContext, useContext, useState } from 'react';

interface IPlaylistContext {
  isSubmittedSuccess: boolean;
  setIsSubmittedSuccess: (bool: boolean) => void;
}

const PlaylistContext = createContext<IPlaylistContext>({
  isSubmittedSuccess: false,
  setIsSubmittedSuccess: () => {},
});

export default function PlaylistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  return (
    <PlaylistContext.Provider
      value={{ isSubmittedSuccess, setIsSubmittedSuccess }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}

export function usePlaylistContext() {
  return useContext(PlaylistContext);
}
