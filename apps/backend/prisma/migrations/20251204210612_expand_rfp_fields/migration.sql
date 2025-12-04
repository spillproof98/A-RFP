-- AlterTable
ALTER TABLE "LibraryFile" ADD COLUMN     "rfpId" TEXT;

-- AlterTable
ALTER TABLE "Rfp" ADD COLUMN     "brief" TEXT,
ADD COLUMN     "budget" INTEGER,
ADD COLUMN     "dueDate" TIMESTAMP(3),
ADD COLUMN     "issueDate" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "progress" INTEGER DEFAULT 0,
ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- AddForeignKey
ALTER TABLE "LibraryFile" ADD CONSTRAINT "LibraryFile_rfpId_fkey" FOREIGN KEY ("rfpId") REFERENCES "Rfp"("id") ON DELETE SET NULL ON UPDATE CASCADE;
