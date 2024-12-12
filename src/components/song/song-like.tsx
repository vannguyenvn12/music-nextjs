import { Box, Button, IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';

interface ISongLikeProps {
  likeCount: number;
}

export default function SongLike({ likeCount }: ISongLikeProps) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Button variant='outlined' color='primary'>
        Like
      </Button>

      <IconButton>
        <FavoriteIcon /> <span>{likeCount}</span>
      </IconButton>
    </Box>
  );
}
