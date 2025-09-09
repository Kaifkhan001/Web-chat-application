/*
  Warnings:

  - You are about to drop the column `contactId` on the `Contact` table. All the data in the column will be lost.
  - Added the required column `phone` to the `Contact` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Contact" DROP CONSTRAINT "Contact_contactId_fkey";

-- AlterTable
ALTER TABLE "public"."Contact" DROP COLUMN "contactId",
ADD COLUMN     "phone" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "email" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Contact" ADD CONSTRAINT "Contact_phone_fkey" FOREIGN KEY ("phone") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
