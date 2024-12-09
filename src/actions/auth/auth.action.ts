'use server';

import { signIn } from '@/libs/auth/auth';

export async function signInWithGithub() {
  await signIn('github', { redirectTo: '/' });
}

export async function signInWithCredentials(formData: FormData) {
  await signIn('credentials', formData);
}
