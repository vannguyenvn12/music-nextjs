import { IAlbumsResponse } from '@/libs/models/album-model';
import { fetchClient } from './fetchClient';

export const albumApi = {
  getAll() {
    return fetchClient<IAlbumsResponse>('GET', '/albums');
  },
};
