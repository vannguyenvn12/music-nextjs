import { IAlbumResponse, IAlbumsResponse } from '@/libs/models/album-model';
import { fetchClient } from './fetchClient';

export const albumApi = {
  getAll() {
    return fetchClient<IAlbumsResponse>({
      method: 'GET',
      url: '/albums',
      tags: ['albums'],
    });
  },
  get(id: string) {
    return fetchClient<IAlbumResponse>({ method: 'GET', url: `/albums/${id}` });
  },
};
