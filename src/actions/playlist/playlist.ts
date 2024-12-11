'use server';

import { playlistApi } from '@/apis/playlist-api';
import { auth } from '@/libs/auth/auth';

export async function createPlaylist(formData: FormData) {
  const session = await auth();

  const title = formData.get('title');
  const description = formData.get('description');

  if (!title || !description || !session?.accessToken) return;

  const data = await playlistApi.create(
    {
      title: title.toString(),
      description: description.toString(),
    },
    session?.accessToken
  );

  console.log('check playlist data', data);
}
