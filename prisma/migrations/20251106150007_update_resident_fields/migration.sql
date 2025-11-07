/*
  Warnings:

  - You are about to drop the column `room` on the `Resident` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Resident` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[dni]` on the table `Resident` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Resident" DROP COLUMN "room",
DROP COLUMN "updatedAt",
ADD COLUMN     "dependency" TEXT NOT NULL DEFAULT 'parcial',
ADD COLUMN     "dni" TEXT NOT NULL DEFAULT 'TEMP-DNI',
ADD COLUMN     "familyContact" TEXT NOT NULL DEFAULT 'No especificado',
ADD COLUMN     "sex" TEXT NOT NULL DEFAULT 'Otro';

-- CreateIndex
CREATE UNIQUE INDEX "Resident_dni_key" ON "Resident"("dni");
