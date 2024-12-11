'use client';

import { Box, Typography } from '@mui/material';
import LyricsIcon from '@mui/icons-material/Lyrics';
import { playlistApi } from '@/apis/playlist-api';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { IPlaylist } from '@/libs/models/playlist-model';

export default function PlaylistList() {
  const [playlists, setPlaylists] = useState<IPlaylist[]>([]);
  const { data: session } = useSession();

  useEffect(() => {
    fetchPlaylists();
  }, []);

  if (!session?.accessToken) return null;

  const fetchPlaylists = async () => {
    const data = await playlistApi.getMyPlaylists(session?.accessToken);

    setPlaylists(data.data);
  };

  return (
    <>
      {playlists.map((playlist) => (
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            p: 2,
            border: '3px solid #fff',
            mb: 1,
          }}
          key={playlist._id}
        >
          <LyricsIcon />
          <Typography
            component={Link}
            href={`/playlist/${playlist._id}`}
            sx={{ color: '#1ed760', textDecoration: 'none' }}
          >
            {playlist.title}
          </Typography>
        </Box>
      ))}
    </>
  );
}
