type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

interface IFetchClient {
  method: HttpMethod;
  url: string;
  data?: unknown;
  accessToken?: string;
  tags?: string[];
}

export async function fetchClient<T>({
  method,
  url,
  data,
  accessToken,
  tags,
}: IFetchClient) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1${url}`,
    {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(data),
      next: { tags },
    }
  );

  return res.json() as T;
}
