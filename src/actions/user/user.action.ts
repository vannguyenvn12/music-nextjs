'use server';

import { userApi } from '@/apis/user-api';
import { auth } from '@/libs/auth/auth';
import { revalidateTag } from 'next/cache';

export async function likeSong(formData: FormData) {
  const session = await auth();
  const songId = formData.get('songId');

  if (!songId || !session?.accessToken) return;

  await userApi.likeSong({ songId: songId.toString() }, session.accessToken);

  revalidateTag('isLike');
  revalidateTag('likeCount');
}

export async function unlikeSong(formData: FormData) {
  const session = await auth();
  const songId = formData.get('songId');

  if (!songId || !session?.accessToken) return;

  await userApi.unlikeSong({ songId: songId.toString() }, session.accessToken);

  revalidateTag('isLike');
  revalidateTag('likeCount');
}
