import express from "express";
import {
  listRfps,
  createRfp,
  getRfp,
  deleteRfp,
  inviteVendor,
  listInvitedVendors,
  nudgeVendors,
  assignVendor
} from "../controllers/rfp.controller";

const router = express.Router();

router.get("/", listRfps);
router.post("/", createRfp);
router.get("/:id", getRfp);
router.delete("/:id", deleteRfp);

// Vendor invites
router.post("/:id/invite", inviteVendor);        // POST { vendorId }
router.get("/:id/vendors", listInvitedVendors);  // List all invited vendors
router.post("/:id/nudge", nudgeVendors);         // Send reminder emails

export default router;
