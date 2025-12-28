'use client';

import React, {useEffect, useLayoutEffect} from 'react';
import {useFormContext} from 'react-hook-form';

import {useRouter} from 'next/navigation';

import Lock from '@/assets/svg/lock';
import {Button} from '@/components/primitives/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/primitives/form';
import {Input} from '@/components/primitives/input';
import Spinner from '@/components/primitives/spinner';

import {SignInFormValues} from './login-form-container';

function PasswordForm() {
  const router = useRouter();
  const form = useFormContext<SignInFormValues>();

  const {password, email} = form.watch();

  useLayoutEffect(() => {
    if (!email) {
      router.replace('/login/email');
    }
  }, []);

  useEffect(() => {
    return () => {
      form.setValue('password', '');
      form.clearErrors('password');
    };
  }, []);

  const isError = form.formState.errors.password;
  const isSubmitting = form.formState.isSubmitting;
  const isDisabled = isSubmitting || !password;
  return (
    <>
      <div className="text-md font-regular text-center text-primary-dark mx-10">
        Ahora sólo tienes que poner tu contraseña.
      </div>
      <div className="px-10 mt-8">
        <FormField
          control={form.control}
          name={`password`}
          render={({field}) => {
            return (
              <FormItem>
                <FormControl>
                  <Input
                    id="password"
                    label={'Contraseña'}
                    placeholder=" "
                    floatingLabel
                    type="password"
                    className="rounded-md"
                    lefticon={<Lock className="text-gray-700" />}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />
        <div className="text-xs link mt-4">¿Olvidaste la contraseña?</div>
        <Button
          variant={isError ? 'destructive' : 'login'}
          disabled={isDisabled}
          className="w-full mt-8 rounded-full"
        >
          {isSubmitting ? <Spinner className="w-6 h-6" /> : 'Continuar'}
        </Button>
      </div>
    </>
  );
}

export default PasswordForm;
