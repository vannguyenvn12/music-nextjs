'use server';

import { signIn } from '@/libs/auth/auth';
import { signInSchema } from '@/libs/schema/auth.schema';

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
    return validatedFields.error.flatten().fieldErrors;
  }

  await signIn('credentials', {
    username: formData.get('username'),
    password: formData.get('password'),
    redirectTo: '/',
  });
}
