import { Request, Response } from "express";
import * as rfpService from "../services/rfp.service";
import * as vendorService from "../services/vendor.service";

export async function listRfps(req: Request, res: Response) {
  try {
    const data = await rfpService.listRfps();
    res.json(data);
  } catch (err: any) {
    res.status(500).send(err.message);
  }
}

export async function createRfp(req: Request, res: Response) {
  try {
    const rfp = await rfpService.createRfp(req.body);
    res.json(rfp);
  } catch (err: any) {
    res.status(500).send(err.message);
  }
}

export async function getRfp(req: Request, res: Response) {
  try {
    const rfp = await rfpService.getRfp(req.params.id);
    if (!rfp) return res.status(404).json({ error: "RFP not found" });
    res.json(rfp);
  } catch (err: any) {
    res.status(500).send(err.message);
  }
}

export async function deleteRfp(req: Request, res: Response) {
  try {
    await rfpService.deleteRfp(req.params.id);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).send(err.message);
  }
}

export async function inviteVendor(req: Request, res: Response) {
  try {
    const { vendorId } = req.body;
    const rfpId = req.params.id;

    const invite = await rfpService.inviteVendorToRfp(rfpId, vendorId);
    res.json(invite);
  } catch (err: any) {
    console.error("INVITE ERROR:", err);   // <-- ADD THIS
    res.status(500).json({ error: err.message });
  }
}


export async function listInvitedVendors(req: Request, res: Response) {
  try {
    const data = await rfpService.listInvitedVendors(req.params.id);
    res.json(data);
  } catch (err: any) {
    res.status(500).send(err.message);
  }
}

export async function nudgeVendors(req: Request, res: Response) {
  try {
    const result = await rfpService.nudgeVendors(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(500).send(err.message);
  }
}

export async function assignVendor(req: Request, res: Response) {
  try {
    const rfpId = req.params.id;
    const { vendorId } = req.body;

    if (!vendorId) {
      return res.status(400).json({ error: "Missing vendorId" });
    }

    const invite = await rfpService.inviteVendorToRfp(rfpId, vendorId);

    res.json(invite);
  } catch (err: any) {
    console.error("Assign Vendor Error:", err);
    res.status(500).send(err.message);
  }
}
