import { createPlaylist } from '@/actions/playlist/playlist';
import { Button, TextField } from '@mui/material';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';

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
            action={createPlaylist}
          >
            <TextField
              name='title'
              label='Title'
              variant='filled'
              fullWidth
              sx={{ mb: 2 }}
            />
            <TextField
              name='description'
              label='Description'
              variant='filled'
              fullWidth
              sx={{ mb: 2 }}
            />

            <Button type='submit' variant='contained'>
              Create
            </Button>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
