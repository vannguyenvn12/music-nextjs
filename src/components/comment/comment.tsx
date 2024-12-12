import { createComment } from '@/actions/comment/comment.action';
import { ISong } from '@/libs/models/song-model';
import { Avatar, Box, Button, TextField, Typography } from '@mui/material';

export default function Comment({ song }: { song: ISong }) {
  return (
    <Box mt={3}>
      <Box sx={{ display: 'flex' }} component='form' action={createComment}>
        <TextField
          type='hidden'
          fullWidth
          name='song'
          value={song._id}
          sx={{ display: 'none' }}
        />
        <TextField
          type='hidden'
          fullWidth
          name='duration'
          value={10}
          sx={{ display: 'none' }}
        />

        <TextField fullWidth name='text' />

        <Button type='submit'>Comment</Button>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center' }} mt={5}>
        <Box>
          <Avatar alt='Remy Sharp' src='/static/images/avatar/1.jpg' />
          <Typography color='primary'>Van Nguyen</Typography>
        </Box>
        <Typography sx={{ ml: 3, flex: 1 }}>
          This song is good, asdasd
        </Typography>
        <Typography>2:30</Typography>
      </Box>
    </Box>
  );
}
