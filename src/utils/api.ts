export function authHeaders(extra: HeadersInit = {}): HeadersInit {
  return {
    ...extra,
  }
}

export async function readApiError(response: Response, fallback: string) {
  try {
    const data = await response.json()
    return data.error || fallback
  } catch {
    return fallback
  }
}
