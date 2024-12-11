'use client';

import RequireLoginModal from '@/components/auth/require-login-modal';
import { useSession } from 'next-auth/react';
import { createContext, useContext, useState } from 'react';

interface IRequireLoginContext {
  isRequire: (cb: () => void) => boolean;
}

const RequireLoginContext = createContext<IRequireLoginContext>({
  isRequire: () => false,
});

export default function RequireLoginProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();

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
