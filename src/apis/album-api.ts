import { IAlbumResponse, IAlbumsResponse } from '@/libs/models/album-model';
import { fetchClient } from './fetchClient';

export const albumApi = {
  getAll() {
    return fetchClient<IAlbumsResponse>({
      method: 'GET',
      url: '/albums',
      next: {
        tags: ['albums'],
        revalidate: 3600,
      },
    });
  },
  get(id: string) {
    return fetchClient<IAlbumResponse>({
      method: 'GET',
      url: `/albums/${id}`,
      next: { tags: ['album'] },
    });
  },
};
