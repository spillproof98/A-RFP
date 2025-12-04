import { Request, Response } from 'express'
import * as vendorService from '../services/vendor.service'

export async function countVendors(req: Request, res: Response) {
  try {
    const total = await vendorService.countVendors();
    res.json({ total });
  } catch (err: any) {
    res.status(500).send(err.message);
  }
}


export async function listVendors(req: Request, res: Response) {
  try {
    const data = await vendorService.listVendors()
    res.json(data)
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}

export async function createVendor(req: Request, res: Response) {
  try {
    const vendor = await vendorService.createVendor(req.body)
    res.json(vendor)
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}

export async function getVendor(req: Request, res: Response) {
  try {
    const vendor = await vendorService.getVendor(req.params.id)
    if (!vendor) return res.status(404).json({ error: 'Vendor not found' })
    res.json(vendor)
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}

export async function updateVendor(req: Request, res: Response) {
  try {
    const vendor = await vendorService.updateVendor(req.params.id, req.body)
    res.json(vendor)
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}

export async function deleteVendor(req: Request, res: Response) {
  try {
    await vendorService.deleteVendor(req.params.id)
    res.json({ success: true })
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}
