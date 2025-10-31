export async function api(path: string, opts: RequestInit = {}) {
  const res = await fetch(path, { ...opts })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.json()
}
