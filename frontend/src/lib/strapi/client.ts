const STRAPI_URL = process.env.STRAPI_API_URL || 'http://localhost:1337';

export async function fetchStrapi(endpoint: string, options = {}) {
  const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...((options as any).headers || {}),
    },
  });

  if (!res.ok) {
    throw new Error(`Strapi fetch failed: ${res.statusText}`);
  }

  return res.json();
}
