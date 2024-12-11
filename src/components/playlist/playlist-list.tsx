import { Box, Typography } from '@mui/material';
import LyricsIcon from '@mui/icons-material/Lyrics';
import { playlistApi } from '@/apis/playlist-api';
import { auth } from '@/libs/auth/auth';
import Link from 'next/link';

export default async function PlaylistList() {
  const session = await auth();

  if (!session?.accessToken) return null;

  const data = await playlistApi.getMyPlaylists(session?.accessToken);

  console.log('check data', data);

  return (
    <>
      {data.data.map((playlist) => (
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
