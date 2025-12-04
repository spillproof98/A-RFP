import { apiGet, apiPost, apiPut, apiDelete } from '../lib/api';

export async function listVendors() {
  return apiGet('/vendors');
}

export async function getVendor(id: string) {
  return apiGet(`/vendors/${id}`);
}

export async function createVendor(data: { name: string; email: string }) {
  return apiPost('/vendors', data);
}

export async function updateVendor(id: string, data: any) {
  return apiPut(`/vendors/${id}`, data);
}

export async function deleteVendor(id: string) {
  return apiDelete(`/vendors/${id}`);
}

export async function countVendors() {
  return apiGet('/vendors/count');
}

export async function inviteVendor(payload: { email: string; rfpId?: string }) {
  return apiPost('/email/send', payload);
}
