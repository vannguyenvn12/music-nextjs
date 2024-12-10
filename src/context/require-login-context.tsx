'use client';

import RequireLoginModal from '@/components/auth/require-login-modal';
import { Session } from 'next-auth';
import { createContext, useContext, useState } from 'react';

interface IRequireLoginContext {
  isRequire: (cb: () => void) => boolean;
}

const RequireLoginContext = createContext<IRequireLoginContext>({
  isRequire: () => false,
});

export default function RequireLoginProvider({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  const isRequire = (cb: () => void) => {
    if (!session?.accessToken) {
      setOpen(true);
      return false;
    } else {
      setOpen(false);
      cb();
      return true;
    }
  };

  return (
    <RequireLoginContext.Provider value={{ isRequire }}>
      {children}

      <RequireLoginModal open={open} handleClose={handleClose} />
    </RequireLoginContext.Provider>
  );
}

export function useRequireLoginContext() {
  return useContext(RequireLoginContext);
}
