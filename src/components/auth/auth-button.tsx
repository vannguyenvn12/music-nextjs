import { Button } from '@mui/material';
import { useFormStatus } from 'react-dom';

export default function AuthButton({
  children,
}: {
  children: React.ReactNode;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type='submit' fullWidth variant='contained' disabled={pending}>
      {children}
    </Button>
  );
}
