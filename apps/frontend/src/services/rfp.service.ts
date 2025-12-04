import { apiGet, apiPost } from '../lib/api'

export async function listRfps() {
  return apiGet('/rfps')
}
export async function createRfp(body: { title: string; description?: string }) {
  return apiPost('/rfps', body)
}
export async function getRfp(id: string) {
  return apiGet(`/rfps/${id}`)
}
