'use server';

import { commentApi } from '@/apis/comment-api';
import { auth } from '@/libs/auth/auth';

export async function createComment(formData: FormData) {
  const song = formData.get('song');
  const text = formData.get('text');
  const duration = formData.get('duration');

  const session = await auth();

  if (!song || !text || !duration || !session?.accessToken) return;

  const data = await commentApi.create(
    {
      song: song.toString(),
      text: text.toString(),
      duration: parseFloat(duration.toString()),
    },
    session.accessToken
  );

  console.log('check comment', data);
}
