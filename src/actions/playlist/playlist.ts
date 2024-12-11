'use server';

import { playlistApi } from '@/apis/playlist-api';

export async function createPlaylist(formData: FormData) {
  const title = formData.get('title');
  const description = formData.get('description');

  console.log({ title, description });

  if (!title || !description) return;

  const data = await playlistApi.create({
    title: title.toString(),
    description: description.toString(),
  });

  console.log('check playlist data', data);
}
