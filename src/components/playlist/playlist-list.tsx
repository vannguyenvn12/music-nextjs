'use client';

import { usePlaylistContext } from '@/context/playlist-context';
import LyricsIcon from '@mui/icons-material/Lyrics';
import { Box, Typography } from '@mui/material';
import Link from 'next/link';
import { useEffect } from 'react';

export default function PlaylistList() {
  const { isSubmittedSuccess, fetchPlaylists, playlists, session } =
    usePlaylistContext();

  useEffect(() => {
    fetchPlaylists();
  }, [session?.accessToken, isSubmittedSuccess]);

  if (!session?.accessToken) return null;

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
