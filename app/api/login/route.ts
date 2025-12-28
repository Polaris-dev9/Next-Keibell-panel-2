import {NextResponse} from 'next/server';

import {initFirebaseApp} from '@/lib/firebase-auth/firebase-admin-config';
import {getSessionCookie} from '@/lib/server-only/auth/get-session-cookie';
import {getCookieStore} from '@/lib/server-only/utils/cookies.utils';
import {getEmployeeAuthInstance} from '@/lib/server-only/utils/firebase-auth.utils';
import {extractBearerToken} from '@/lib/server-only/utils/headers.utils';
import {getSessionCookieName} from '@/utils/config.utils';

initFirebaseApp();

const sessionCookieName = getSessionCookieName();

export const GET = async () => {
  const session = await getSessionCookie();

  if (!session || session.trim() === '') {
    return NextResponse.json({isLogged: false}, {status: 401});
  }

  try {
    const decodedClaims = await getEmployeeAuthInstance().verifySessionCookie(
      session,
      true,
    );

    if (!decodedClaims) {
      return NextResponse.json({isLogged: false}, {status: 401});
    }

    return NextResponse.json({isLogged: true}, {status: 200});
  } catch (error) {
    // Session cookie is invalid or expired
    return NextResponse.json({isLogged: false}, {status: 401});
  }
};

export const POST = async () => {
  const idToken = await extractBearerToken();
  if (idToken) {
    const cookieStore = await getCookieStore();
    const decodedToken = await getEmployeeAuthInstance().verifyIdToken(idToken);
    if (decodedToken) {
      const expiresIn = 60 * 60 * 24 * 5 * 1000;
      const sessionCookie = await getEmployeeAuthInstance().createSessionCookie(
        idToken,
        {
          expiresIn,
        },
      );
      const isProduction = process.env.NODE_ENV === 'production';
      const options = {
        name: sessionCookieName,
        value: sessionCookie,
        maxAge: expiresIn,
        httpOnly: true,
        secure: true,
        domain: isProduction ? '.keibell.com' : 'localhost',
      };

      cookieStore.set(options);
      return NextResponse.json({success: true}, {status: 200});
    } else {
      const options = {
        name: sessionCookieName,
        value: '',
        maxAge: -1,
      };
      cookieStore.set(options);
      return NextResponse.json({error: 'Unauthorized'}, {status: 401});
    }
  }
  return NextResponse.json({error: 'Unauthorized'}, {status: 401});
};
