type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export async function fetchClient<T>(method: HttpMethod, url: string) {
  const res = await fetch(`${process.env.BACKEND_URL}${url}`, {
    method,
  });

  return res.json() as T;
}
