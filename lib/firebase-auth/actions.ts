import {
  UserCredential,
  fetchSignInMethodsForEmail,
  signInWithEmailAndPassword,
  signOut as signOutUser,
} from 'firebase/auth';
import {z} from 'zod';

import {employeeTenant} from '@/utils/firebase-tenant-ids.utils';

import {auth} from './firebase-config';

export const ZSignInFormSchema = z.object({
  email: z.string().email().min(1),
  password: z.string().min(8),
});

export type TSignInFormSchema = z.infer<typeof ZSignInFormSchema>;

interface SignInResult {
  result: UserCredential | null;
  error: string | null;
}

auth.tenantId = employeeTenant;

export const signIn = async (
  email: string,
  pass: string,
): Promise<SignInResult> => {
  try {
    const result = (await signInWithEmailAndPassword(
      auth,
      email,
      pass,
    )) as UserCredential;
    const idToken = await result.user.getIdToken();
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });
    if (res.status === 401) {
      await signOut();
      return {
        result: null,
        error: 'Email o contraseña incorrecta',
      };
    }
    return {
      result,
      error: null,
    };
  } catch (e: any) {
    console.log(e);
    let code;
    switch (e?.code) {
      case 'auth/user-not-found':
        code = 'Email o contraseña incorrecta';
        break;
      case 'auth/wrong-password':
        code = 'Email o contraseña incorrecta';
        break;
      case 'auth/invalid-login-credentials':
        code = 'Email o contraseña incorrecta';
        break;
      default:
        code = 'Error al iniciar sesión';
        break;
    }
    return {
      result: null,
      error: code,
    };
  }
};

export const signOut = async () => {
  try {
    await signOutUser(auth);
    await fetch('/api/signout', {
      method: 'POST',
    });
  } catch (error) {}
};

export const checkEmail = async (email: string): Promise<boolean> => {
  try {
    const res = await fetchSignInMethodsForEmail(auth, email);
    return res.length > 0;
  } catch (e: any) {
    // Email doesn't exist or other auth error - this is expected behavior
    // Return false to indicate email is not registered
    if (e?.code === 'auth/user-not-found' || e?.code === 'auth/invalid-email') {
      return false;
    }
    // For other errors, log but still return false
    console.warn('Error checking email:', e?.code || e?.message);
    return false;
  }
};
