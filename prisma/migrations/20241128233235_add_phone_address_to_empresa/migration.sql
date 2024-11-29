/*
  Warnings:

  - Added the required column `address` to the `Empresa` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Empresa` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Empresa" ADD COLUMN     "address" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL;
