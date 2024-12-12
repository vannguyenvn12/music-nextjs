import { createComment } from '@/actions/comment/comment.action';
import { commentApi } from '@/apis/comment-api';
import { ISong } from '@/libs/models/song-model';
import { Avatar, Box, Button, TextField, Typography } from '@mui/material';

export default async function Comment({ song }: { song: ISong }) {
  const comments = await commentApi.getAll(song._id);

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

      {comments.data.map((comment) => (
        <Box
          sx={{ display: 'flex', alignItems: 'center' }}
          mt={5}
          key={comment._id}
        >
          <Box>
            <Avatar alt='Remy Sharp' src='/static/images/avatar/1.jpg' />
            <Typography color='primary'>{comment.commentByName}</Typography>
          </Box>
          <Typography sx={{ ml: 3, flex: 1 }}>{comment.text}</Typography>
          <Typography>2:30</Typography>
        </Box>
      ))}
    </Box>
  );
}
