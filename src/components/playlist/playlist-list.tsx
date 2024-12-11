import { Box, Typography } from '@mui/material';
import LyricsIcon from '@mui/icons-material/Lyrics';
import { playlistApi } from '@/apis/playlist-api';
import { auth } from '@/libs/auth/auth';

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
          <Typography sx={{ color: '#1ed760' }}>{playlist.title}</Typography>
        </Box>
      ))}
    </>
  );
}
