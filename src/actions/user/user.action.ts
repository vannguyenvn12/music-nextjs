'use server';

import { userApi } from '@/apis/user-api';
import { auth } from '@/libs/auth/auth';

export async function likeSong(prevState: unknown, formData: FormData) {
  const session = await auth();
  const songId = formData.get('songId');

  if (!songId || !session?.accessToken) return;

  await userApi.likeSong({ songId: songId.toString() }, session.accessToken);

  return {
    _isSuccess: true,
  };
}

export async function unlikeSong(prevState: unknown, formData: FormData) {
  const session = await auth();
  const songId = formData.get('songId');

  if (!songId || !session?.accessToken) return;

  await userApi.unlikeSong({ songId: songId.toString() }, session.accessToken);

  return {
    _isSuccess: true,
  };
}
