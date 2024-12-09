type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export async function fetchClient<T>(
  method: HttpMethod,
  url: string,
  data?: unknown
) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1${url}`,
    {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  );

  return res.json() as T;
}
