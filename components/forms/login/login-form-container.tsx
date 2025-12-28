'use client';

import React from 'react';
import {SubmitHandler, useForm} from 'react-hook-form';

import {useRouter} from 'next/navigation';

import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';

import {Form} from '@/components/primitives/form';
import {signIn} from '@/lib/firebase-auth/actions';

export const ZSignInFormSchema = z.object({
  email: z
    .string()
    .email({
      message: 'Introduce un correo electrónico válido',
    })
    .min(1),
  password: z.string(),
  // .regex(new RegExp('.*[A-Z].*'), {
  //   message: 'La contraseña debe tener al menos una letra mayúscula',
  // })
  // .regex(new RegExp('.*[a-z].*'), {
  //   message: 'La contraseña debe tener al menos una letra minúscula',
  // })
  // .regex(new RegExp('.*\\d.*'), {
  //   message: 'La contraseña debe tener al menos un número',
  // })
  // .regex(new RegExp('.*[`~<>?,./!@#$%^&*()\\-_+="\'|{}\\[\\];:\\\\].*'), {
  //   message: 'La contraseña debe tener al menos un carácter especial',
  // })
  // .min(8, {message: 'La contraseña debe tener al menos 8 caracteres'})
  // .max(72, {message: 'La contraseña no puede tener más de 72 caracteres'}),
});
export type SignInFormValues = z.input<typeof ZSignInFormSchema>;
export type TSignInFormSchema = z.infer<typeof ZSignInFormSchema>;

interface LoginFormContainerProps {
  children: React.ReactNode;
}

function LoginFormContainer({children}: LoginFormContainerProps) {
  const router = useRouter();
  const form = useForm<TSignInFormSchema>({
    resolver: zodResolver(ZSignInFormSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const {handleSubmit} = form;

  const onSubmit: SubmitHandler<TSignInFormSchema> = async data => {
    const {result, error} = await signIn(data.email, data.password);
    if (error) {
      form.setError('password', {
        type: 'manual',
        message: error,
      });
      return;
    }
    router.replace('/ch/conversations');
  };
  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>{children}</form>
    </Form>
  );
}

export default LoginFormContainer;
