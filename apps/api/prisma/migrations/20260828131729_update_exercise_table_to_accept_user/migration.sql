/*
  Warnings:

  - Added the required column `isCustomized` to the `exercises` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "exercises" ADD COLUMN     "isCustomized" BOOLEAN NOT NULL,
ADD COLUMN     "userID" UUID;

-- AddForeignKey
ALTER TABLE "exercises" ADD CONSTRAINT "exercises_userID_fkey" FOREIGN KEY ("userID") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
