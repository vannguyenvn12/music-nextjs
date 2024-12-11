'use client';

import { Button } from '@mui/material';
import { useFormStatus } from 'react-dom';

export default function SubmitPlaylist() {
  const { pending } = useFormStatus();

  return (
    <Button type='submit' variant='contained' disabled={pending}>
      Create
    </Button>
  );
}
