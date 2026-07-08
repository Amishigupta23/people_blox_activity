/*
  Warnings:

  - You are about to drop the column `UnlockTime` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `attempt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `firstFailedAt` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "UnlockTime",
DROP COLUMN "attempt",
DROP COLUMN "firstFailedAt";

-- CreateTable
CREATE TABLE "LoginAttempt" (
    "id" SERIAL NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "LoginAttempt_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "LoginAttempt" ADD CONSTRAINT "LoginAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
