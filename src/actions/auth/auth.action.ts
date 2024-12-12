'use server';

import { signIn } from '@/libs/auth/auth';
import { signInSchema, signUpSchema } from '@/libs/schema/auth.schema';
import { CredentialsSignin } from 'next-auth';

export async function signInWithGithub() {
  await signIn('github', { redirectTo: '/' });
}

export async function signInWithCredentials(
  prevState: unknown,
  formData: FormData
) {
  const validatedFields = signInSchema.safeParse({
    username: formData.get('username'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    const result = validatedFields.error.flatten().fieldErrors;
    return {
      _isSuccess: false,
      ...result,
      _error: [''],
    };
  }

  try {
    await signIn('credentials', {
      username: formData.get('username'),
      password: formData.get('password'),
      redirect: false,
    });

    return {
      _isSuccess: true,
      username: [''],
      password: [''],
      _error: [''],
    };
  } catch (error: unknown) {
    if (error instanceof CredentialsSignin) {
      return {
        _isSuccess: false,
        username: [''],
        password: [''],
        _error: ['Bad Credentials'],
      };
    }

    return {
      _isSuccess: false,
      username: [''],
      password: [''],
      _error: ['Something went wrong'],
    };
  }
}

export async function signUpWithCredentials(
  prevState: unknown,
  formData: FormData
) {
  const validatedFields = signUpSchema.safeParse({
    name: formData.get('name'),
    username: formData.get('username'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return validatedFields.error.flatten().fieldErrors;
  }

  await signIn('credentials', {
    name: formData.get('name'),
    username: formData.get('username'),
    password: formData.get('password'),
    redirectTo: '/',
  });
}
