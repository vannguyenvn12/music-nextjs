'use server';

import { signIn } from '@/libs/auth/auth';
import { signInSchema, signUpSchema } from '@/libs/schema/auth.schema';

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
    };
  } catch (error: unknown) {
    console.log('check error', error);
    return {
      _isSuccess: false,
      username: [''],
      password: [''],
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
