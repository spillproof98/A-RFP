import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export async function listVendors() {
  return prisma.vendor.findMany({ orderBy: { name: 'asc' } })
}

export async function createVendor(payload: { name: string; email: string }) {
  return prisma.vendor.create({
    data: { name: payload.name, email: payload.email }
  })
}

export async function getVendor(id: string) {
  return prisma.vendor.findUnique({
    where: { id }
  })
}

export async function updateVendor(id: string, data: any) {
  return prisma.vendor.update({
    where: { id },
    data
  })
}

export async function deleteVendor(id: string) {
  return prisma.vendor.delete({
    where: { id }
  })
}

export async function countVendors() {
  return prisma.vendor.count()
}
