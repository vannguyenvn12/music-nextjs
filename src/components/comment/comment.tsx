'use client';

import { createComment } from '@/actions/comment/comment.action';
import { useAudioContext } from '@/context/audio-context';
import { convertToMinute } from '@/libs/common/convertToMinute';
import { IComment } from '@/libs/models/comment-model';
import { ISong } from '@/libs/models/song-model';
import { Avatar, Box, Button, TextField, Typography } from '@mui/material';

export default function Comment({
  song,
  comments,
}: {
  song: ISong;
  comments: IComment[];
}) {
  const { currentDuration } = useAudioContext();

  console.log('check current duration', currentDuration);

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
          value={currentDuration}
          sx={{ display: 'none' }}
        />

        <TextField fullWidth name='text' />

        <Button type='submit'>Comment</Button>
      </Box>

      {comments.map((comment) => (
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
          <Typography>{convertToMinute(comment.duration)}</Typography>
        </Box>
      ))}
    </Box>
  );
}
