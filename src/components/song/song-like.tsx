import { Box, Button, IconButton, TextField } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { likeSong } from '@/actions/user/user.action';
import { ISong } from '@/libs/models/song-model';
import { userApi } from '@/apis/user-api';
import { auth } from '@/libs/auth/auth';

interface ISongLikeProps {
  likeCount: number;
  song: ISong;
}

export default async function SongLike({ likeCount, song }: ISongLikeProps) {
  const session = await auth();

  if (!session?.accessToken) return null;

  const checkLikeSongData = await userApi.checkLikeSong(
    song._id,
    session.accessToken
  );

  console.log('check like song', checkLikeSongData);

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Box component='form' action={likeSong}>
        <TextField type='hidden' name='songId' value={song._id} />

        <Button
          type='submit'
          variant='outlined'
          color={checkLikeSongData.data ? 'warning' : 'primary'}
        >
          {checkLikeSongData.data ? 'Liked' : 'Like'}
        </Button>
      </Box>

      <IconButton>
        <FavoriteIcon /> <span>{likeCount}</span>
      </IconButton>
    </Box>
  );
}
