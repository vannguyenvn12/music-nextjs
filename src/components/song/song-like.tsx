import { Box, Button, IconButton, TextField } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { likeSong } from '@/actions/user/user.action';
import { ISong } from '@/libs/models/song-model';

interface ISongLikeProps {
  likeCount: number;
  song: ISong;
}

export default function SongLike({ likeCount, song }: ISongLikeProps) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Box component='form' action={likeSong}>
        <TextField type='hidden' name='songId' value={song._id} />

        <Button type='submit' variant='outlined' color='primary'>
          Like
        </Button>
      </Box>

      <IconButton>
        <FavoriteIcon /> <span>{likeCount}</span>
      </IconButton>
    </Box>
  );
}
