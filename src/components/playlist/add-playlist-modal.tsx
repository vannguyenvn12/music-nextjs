'use client';

import { createPlaylist } from '@/actions/playlist/playlist';
import { TextField } from '@mui/material';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import { useActionState, useEffect } from 'react';
import SubmitPlaylist from './submit-playlist';
import { usePlaylistContext } from '@/context/playlist-context';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

interface IAddPlaylistModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function AddPlaylistModal({
  open,
  setOpen,
}: IAddPlaylistModalProps) {
  const { setIsSubmittedSuccess } = usePlaylistContext();

  const [state, formAction] = useActionState(createPlaylist, {
    title: [''],
    description: [''],
    _error: [''],
  });

  useEffect(() => {
    if (!state) {
      setIsSubmittedSuccess(true);
      setOpen(false);
    }
  }, [state]);

  return (
    <div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby='modal-modal-title'
        aria-describedby='modal-modal-description'
      >
        <Box sx={style}>
          <Typography
            id='modal-modal-title'
            variant='h6'
            component='h2'
            sx={{ mb: 2 }}
          >
            Create a new playlist
          </Typography>
          <Box
            component='form'
            noValidate
            autoComplete='off'
            action={formAction}
          >
            <TextField
              error={Boolean(state?.title?.[0])}
              helperText={state?.title?.[0]}
              name='title'
              label='Title'
              variant='filled'
              fullWidth
              sx={{ mb: 2 }}
            />
            <TextField
              error={Boolean(state?.description?.[0])}
              helperText={state?.description?.[0]}
              name='description'
              label='Description'
              variant='filled'
              fullWidth
              sx={{ mb: 2 }}
            />

            {state?._error?.[0] && (
              <Typography color='error'>{state?._error?.[0]}</Typography>
            )}

            <SubmitPlaylist>Create</SubmitPlaylist>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
