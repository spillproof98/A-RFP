export async function apiGet<T = any>(path: string) {
  const res = await fetch(`/api${path}`)
  if (!res.ok) {
    const txt = await res.text()
    throw new Error(txt || 'API error')
  }
  return (await res.json()) as T
}

export async function apiPost<T = any>(path: string, body?: any) {
  const res = await fetch(`/api${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  })
  if (!res.ok) throw new Error(await res.text())
  return (await res.json()) as T
}

export async function apiPut<T = any>(path: string, body?: any) {
  const res = await fetch(`/api${path}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  })
  if (!res.ok) throw new Error(await res.text())
  return (await res.json()) as T
}

export async function apiDelete<T = any>(path: string) {
  const res = await fetch(`/api${path}`, {
    method: 'DELETE'
  })
  if (!res.ok) throw new Error(await res.text())
  return (await res.json()) as T
}
