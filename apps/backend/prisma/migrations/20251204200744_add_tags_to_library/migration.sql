-- AlterTable
ALTER TABLE "LibraryFile" ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];
