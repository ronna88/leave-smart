/*
  Warnings:

  - The primary key for the `Empresa` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Ferias` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `FeriasPendente` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Funcionario` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `PeriodoAquisitivo` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `SolicitacaoFerias` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "Ferias" DROP CONSTRAINT "Ferias_funcionarioId_fkey";

-- DropForeignKey
ALTER TABLE "Ferias" DROP CONSTRAINT "Ferias_periodoAquisitivoId_fkey";

-- DropForeignKey
ALTER TABLE "FeriasPendente" DROP CONSTRAINT "FeriasPendente_funcionarioId_fkey";

-- DropForeignKey
ALTER TABLE "Funcionario" DROP CONSTRAINT "Funcionario_empresaId_fkey";

-- DropForeignKey
ALTER TABLE "PeriodoAquisitivo" DROP CONSTRAINT "PeriodoAquisitivo_funcionarioId_fkey";

-- DropForeignKey
ALTER TABLE "SolicitacaoFerias" DROP CONSTRAINT "SolicitacaoFerias_funcionarioId_fkey";

-- AlterTable
ALTER TABLE "Empresa" DROP CONSTRAINT "Empresa_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Empresa_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Empresa_id_seq";

-- AlterTable
ALTER TABLE "Ferias" DROP CONSTRAINT "Ferias_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "funcionarioId" SET DATA TYPE TEXT,
ALTER COLUMN "periodoAquisitivoId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Ferias_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Ferias_id_seq";

-- AlterTable
ALTER TABLE "FeriasPendente" DROP CONSTRAINT "FeriasPendente_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "funcionarioId" SET DATA TYPE TEXT,
ADD CONSTRAINT "FeriasPendente_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "FeriasPendente_id_seq";

-- AlterTable
ALTER TABLE "Funcionario" DROP CONSTRAINT "Funcionario_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "empresaId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Funcionario_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Funcionario_id_seq";

-- AlterTable
ALTER TABLE "PeriodoAquisitivo" DROP CONSTRAINT "PeriodoAquisitivo_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "funcionarioId" SET DATA TYPE TEXT,
ADD CONSTRAINT "PeriodoAquisitivo_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "PeriodoAquisitivo_id_seq";

-- AlterTable
ALTER TABLE "SolicitacaoFerias" DROP CONSTRAINT "SolicitacaoFerias_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "funcionarioId" SET DATA TYPE TEXT,
ADD CONSTRAINT "SolicitacaoFerias_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "SolicitacaoFerias_id_seq";

-- AddForeignKey
ALTER TABLE "Funcionario" ADD CONSTRAINT "Funcionario_empresaId_fkey" FOREIGN KEY ("empresaId") REFERENCES "Empresa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PeriodoAquisitivo" ADD CONSTRAINT "PeriodoAquisitivo_funcionarioId_fkey" FOREIGN KEY ("funcionarioId") REFERENCES "Funcionario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SolicitacaoFerias" ADD CONSTRAINT "SolicitacaoFerias_funcionarioId_fkey" FOREIGN KEY ("funcionarioId") REFERENCES "Funcionario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ferias" ADD CONSTRAINT "Ferias_funcionarioId_fkey" FOREIGN KEY ("funcionarioId") REFERENCES "Funcionario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ferias" ADD CONSTRAINT "Ferias_periodoAquisitivoId_fkey" FOREIGN KEY ("periodoAquisitivoId") REFERENCES "PeriodoAquisitivo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeriasPendente" ADD CONSTRAINT "FeriasPendente_funcionarioId_fkey" FOREIGN KEY ("funcionarioId") REFERENCES "Funcionario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
