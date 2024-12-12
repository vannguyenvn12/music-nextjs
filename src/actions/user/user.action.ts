'use server';

import { userApi } from '@/apis/user-api';
import { auth } from '@/libs/auth/auth';

export async function likeSong(formData: FormData) {
  const session = await auth();
  const songId = formData.get('songId');

  if (!songId || !session?.accessToken) return;

  const data = await userApi.likeSong(
    { songId: songId.toString() },
    session.accessToken
  );

  console.log('check like data', data);
}
