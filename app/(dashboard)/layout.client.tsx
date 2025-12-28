'use client';

import {useEffect} from 'react';

import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {getAuth} from 'firebase/auth';

import {useAuthStore} from '@/lib/client-only/stores/auth/auth.store';
import {onAppStartup} from '@/utils/startup.utils';

export type LayoutClientProps = {
  children: React.ReactNode;
};
const queryClient = new QueryClient();

function LayoutClient({children}: LayoutClientProps) {
  const {setIdToken} = useAuthStore();

  useEffect(() => {
    const prepareIdToken = async () => {
      const auth = getAuth();
      auth.onAuthStateChanged(async user => {
        if (user) {
          const idToken = await user.getIdToken(true);
          setIdToken(idToken);
          await onAppStartup();
        } else {
          setIdToken('');
        }
      });
    };
    prepareIdToken();
  }, [setIdToken]);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

export default LayoutClient;
