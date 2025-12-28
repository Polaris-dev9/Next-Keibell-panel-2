'use client';

import React from 'react';
import {useFormContext} from 'react-hook-form';

import {useRouter} from 'next/navigation';

import UserIcon from '@/assets/svg/user';
import {Button} from '@/components/primitives/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/primitives/form';
import {Input} from '@/components/primitives/input';
import Spinner from '@/components/primitives/spinner';
import {checkEmail} from '@/lib/firebase-auth/actions';

import {SignInFormValues} from './login-form-container';

function EmailForm() {
  const router = useRouter();
  const form = useFormContext<SignInFormValues>();
  const {email} = form.watch();

  const isError = form.formState.errors.email;
  const isSubmitting = form.formState.isSubmitting;
  const isDisabled = isSubmitting || !email;

  const goNext = async () => {
    if (isError) return;

    try {
      const existingUser = await checkEmail(email);
      if (existingUser) {
        router.push('/login/password');
      } else {
        form.setError('email', {
          type: 'manual',
          message: 'No existe una cuenta de usuario con este email.',
        });
      }
    } catch (error) {}
  };
  return (
    <>
      <div className="text-md font-regular text-center text-primary-dark mx-10">
        Introduce tu correo electrónico para entrar a tu cuenta de Keibell.
      </div>
      <div className="px-10 mt-8">
        <FormField
          control={form.control}
          name={`email`}
          render={({field}) => {
            return (
              <FormItem>
                <FormControl>
                  <Input
                    id="email"
                    label={'Correo electrónico'}
                    placeholder=""
                    floatingLabel
                    className="rounded-md"
                    lefticon={<UserIcon className="text-gray-700" />}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <Button
          type={'button'}
          variant={isError ? 'destructive' : 'login'}
          disabled={isDisabled}
          className={`w-full mt-8 rounded-full `}
          onClick={goNext}
        >
          {isSubmitting ? <Spinner className="w-6 h-6" /> : 'Continuar'}
        </Button>
      </div>
    </>
  );
}

export default EmailForm;
