'use client';

import { useSession } from 'next-auth/react';
import { useState } from 'react';

export default function useRequireLogin() {
  const session = useSession();
  const [open, setOpen] = useState(false);

  const isRequire = () => {
    if (!session.data?.accessToken) {
      setOpen(true);
      return false;
    } else {
      setOpen(false);
      return true;
    }
  };

  const handleClose = () => setOpen(false);

  return { open, isRequire, handleClose };
}
