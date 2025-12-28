import {redirect} from 'next/navigation';

import {getServerSession} from '@/lib/server-only/auth/get-server-session';

export default async function Home() {
  const {user} = await getServerSession();
  if (user) {
    redirect('/ch/conversations');
  } else {
    redirect('/login');
  }
  return <></>;
}
