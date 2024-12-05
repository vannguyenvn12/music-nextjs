import { fetchClient } from './fetchClient';

export const albumApi = {
  getAll() {
    return fetchClient('GET', '/albums/pagination?page=1&limit=6');
  },
};
