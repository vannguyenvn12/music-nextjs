import { ISongResponse } from '@/libs/models/song-model';
import { fetchClient } from './fetchClient';

export const songApi = {
  get(id: string) {
    return fetchClient<ISongResponse>({ method: 'GET', url: `/songs/${id}` });
  },
  getBySlug(slug: string) {
    return fetchClient<ISongResponse>({
      method: 'GET',
      url: `/songs/${slug}/slug`,
    });
  },
};
