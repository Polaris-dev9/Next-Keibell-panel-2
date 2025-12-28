import {NextRequest, NextResponse} from 'next/server';

import {auth} from 'firebase-admin';

import {getServerSession} from '../auth/get-server-session';

export const authenticatedMiddleware = (
  handler: (
    request: NextRequest,
    route: {params: Promise<Record<string, string>>},
    user: auth.UserRecord,
  ) => Promise<any>,
) => {
  return async (
    req: NextRequest,
    {params}: {params: Promise<Record<string, string>>},
  ) => {
    const {session, user} = await getServerSession();

    if (!user || !session) {
      return NextResponse.json(
        {success: false, message: 'Unauthorized'},
        {status: 401},
      );
    }

    return handler(req, {params}, user);
  };
};
