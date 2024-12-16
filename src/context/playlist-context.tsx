'use client';

import { playlistApi } from '@/apis/playlist-api';
import { IPlaylist } from '@/libs/models/playlist-model';
import { Session } from 'next-auth';
import { useSession } from 'next-auth/react';
import { createContext, useContext, useState } from 'react';

interface IPlaylistContext {
  isSubmittedSuccess: boolean;
  setIsSubmittedSuccess: (bool: boolean) => void;
  fetchPlaylists: () => void;
  playlists: IPlaylist[];
  session: Session | null;
}

const PlaylistContext = createContext<IPlaylistContext>({
  isSubmittedSuccess: false,
  setIsSubmittedSuccess: () => {},
  fetchPlaylists: () => {},
  playlists: [],
  session: null,
});

export default function PlaylistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  const { data: session } = useSession();

  const [playlists, setPlaylists] = useState<IPlaylist[]>([]);

  const fetchPlaylists = async () => {
    if (!session?.accessToken) return;
    const data = await playlistApi.getMyPlaylists(session.accessToken);
    if (data.message === 'success') {
      setPlaylists(data.data);
    } else {
      setPlaylists([]);
    }
  };

  return (
    <PlaylistContext.Provider
      value={{
        isSubmittedSuccess,
        setIsSubmittedSuccess,
        fetchPlaylists,
        playlists,
        session,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}

export function usePlaylistContext() {
  return useContext(PlaylistContext);
}
