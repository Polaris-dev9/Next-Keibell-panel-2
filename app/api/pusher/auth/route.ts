import {NextRequest, NextResponse} from 'next/server';

import pusher from '@/lib/pusher/pusher-server';
import {authenticatedMiddleware} from '@/lib/server-only/middleware/authenticated';

export const POST = authenticatedMiddleware(async (req: NextRequest) => {
  const formData = await req.formData();
  const socket_id = formData.get('socket_id') as string;
  const channel_name = formData.get('channel_name') as string;

  const auth = pusher.authorizeChannel(socket_id, channel_name);
  return NextResponse.json(auth);
});
