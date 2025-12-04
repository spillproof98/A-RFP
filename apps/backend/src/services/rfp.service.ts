import { PrismaClient } from "@prisma/client";
import { sendRfpEmailToVendor } from "../services/email.services";
import { compareProposals } from "../services/ai/compareEngine.service";

const prisma = new PrismaClient();

export async function listRfps() {
  return prisma.rfp.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createRfp(data: any) {
  return prisma.rfp.create({
    data: {
      title: data.title,
      brief: data.brief || null,
      description: data.description || data.brief || null,
      budget: data.budget ? Number(data.budget) : null,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      issueDate: data.issueDate ? new Date(data.issueDate) : undefined,
      status: data.status || "draft",
      progress: data.progress ?? 0,
    },
  });
}

export async function getRfp(id: string) {
  return prisma.rfp.findUnique({
    where: { id },
    include: {
      attachments: true,
      proposals: { include: { vendor: true } },
      invitedVendors: { include: { vendor: true } }
    },
  });
}

// INVITE A VENDOR (RfpVendor table)
export async function inviteVendorToRfp(rfpId: string, vendorId: string) {
  return prisma.rfpVendor.upsert({
    where: { rfpId_vendorId: { rfpId, vendorId } },
    update: {},
    create: { rfpId, vendorId }
  });
}

export async function listInvitedVendors(rfpId: string) {
  return prisma.rfpVendor.findMany({
    where: { rfpId },
    include: { vendor: true }
  });
}

// SEND REMINDERS
export async function nudgeVendors(rfpId: string) {
  const invited = await prisma.rfpVendor.findMany({
    where: { rfpId },
    include: { vendor: true }
  });

  for (const iv of invited) {
    await sendRfpEmailToVendor(iv.vendor.email, "Reminder to submit proposal");
  }

  return { sent: invited.length };
}

// VENDOR SUBMITS PROPOSAL (not auto-create on invite)
export async function createProposal(rfpId: string, vendorId: string, content: string) {
  return prisma.proposal.create({
    data: { rfpId, vendorId, content }
  });
}

export async function compareRfpResponses(rfpId: string) {
  const proposals = await prisma.proposal.findMany({
    where: { rfpId },
    include: { vendor: true }
  });

  return compareProposals(proposals);
}

export async function deleteRfp(id: string) {
  return prisma.rfp.delete({
    where: { id },
  });
}
