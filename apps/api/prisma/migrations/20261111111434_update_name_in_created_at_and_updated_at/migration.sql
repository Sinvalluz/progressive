/*
  Warnings:

  - You are about to drop the column `createdAt` on the `equipments` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `equipments` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `muscle_groups` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `muscle_groups` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `registration_tokens` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `created_at` to the `equipments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `equipments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `created_at` to the `exercises` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `exercises` table without a default value. This is not possible if the table is not empty.
  - Added the required column `created_at` to the `muscle_groups` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `muscle_groups` table without a default value. This is not possible if the table is not empty.
  - Added the required column `created_at` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "equipments" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "exercises" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "muscle_groups" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "registration_tokens";
