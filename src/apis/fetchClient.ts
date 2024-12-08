type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export async function fetchClient<T>(method: HttpMethod, url: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1${url}`,
    {
      method,
    }
  );

  return res.json() as T;
}
