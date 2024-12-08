import { ISongResponse } from '@/libs/models/song-model';
import { fetchClient } from './fetchClient';

export const songApi = {
  get(id: string) {
    return fetchClient<ISongResponse>('GET', `/songs/${id}`);
  },
};
