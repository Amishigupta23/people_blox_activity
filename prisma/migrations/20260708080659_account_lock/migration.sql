/*
  Warnings:

  - You are about to drop the column `failed` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "failed",
ADD COLUMN     "firstFailedAt" TIMESTAMP(3);
