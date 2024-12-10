import { IAlbumResponse, IAlbumsResponse } from '@/libs/models/album-model';
import { fetchClient } from './fetchClient';

export const albumApi = {
  getAll() {
    return fetchClient<IAlbumsResponse>('GET', '/albums');
  },
  get(id: string) {
    return fetchClient<IAlbumResponse>('GET', `/albums/${id}`);
  },
};
