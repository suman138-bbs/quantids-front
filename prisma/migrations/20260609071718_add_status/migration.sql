-- CreateEnum
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'TRIAL_BOOKED', 'ATTENDED', 'CONVERTED', 'LOST');

-- AlterTable
ALTER TABLE "TrialBooking" ADD COLUMN     "status" "LeadStatus" NOT NULL DEFAULT 'NEW';
