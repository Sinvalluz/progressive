/*
  Warnings:

  - Added the required column `type` to the `exercises` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ExerciseType" AS ENUM ('WEIGHT_AND_REPS', 'REPS_ONLY', 'BODYWEIGHT_WITH_WEIGHT', 'ASSISTED_BODYWEIGHT', 'DURATION', 'WEIGHT_AND_DURATION', 'DISTANCE_AND_DURATION', 'WEIGHT_AND_DISTANCE');

-- AlterTable
ALTER TABLE "exercises" ADD COLUMN     "imgUrl" TEXT,
ADD COLUMN     "type" "ExerciseType" NOT NULL;
