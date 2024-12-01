"use server";

import { db } from "@/app/_lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

interface UpsertVacationParams {
  id?: string;
  periodoAquisitivoId: string;
  funcionarioId: string;
  dataInicio: Date;
  dataFim: Date;
  observacao?: string;
  vendido?: boolean;
}

export const upsertVacation = async (params: UpsertVacationParams) => {
  // console.log("upsertVacation: ", params);

  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  // Antes de salvar as informações de férias, é necessário verificar
  // se o período de férias tem os dias disponíveis.
  const periodoAquisitivo = await db.periodoAquisitivo.findUnique({
    where: { id: params.periodoAquisitivoId },
  });
  if (!periodoAquisitivo) {
    throw new Error("Período Aquisitivo não encontrado");
  }

  // calcula a quantidade de dias de férias
  const diffTime = Math.abs(
    params.dataFim.getTime() - params.dataInicio.getTime(),
  );
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24) + 1);
  if (diffDays > periodoAquisitivo.diasDisponiveis) {
    throw new Error("Quantidade de dias de férias superior ao disponível");
  }

  // Se for uma atualização, verifica a quantidade de dias de férias salvas no banco
  if (params.id) {
    const feriasAnterior = await db.ferias.findUnique({
      where: { id: params.id },
    });
    if (!feriasAnterior) {
      throw new Error("Férias não encontradas");
    }
    const diffTimeAnterior = Math.abs(
      feriasAnterior.dataFim.getTime() - feriasAnterior.dataInicio.getTime(),
    );
    const diffDaysAnterior = Math.ceil(
      diffTimeAnterior / (1000 * 60 * 60 * 24) + 1,
    );
    // Se a soma da quantidade de dias de férias anteriores com a quantidade de dias anterior for menor que
    // a quantidade de dias de férias solicitada, então não é possível
    // atualizar as férias.
    if (periodoAquisitivo.diasDisponiveis + diffDaysAnterior < diffDays) {
      throw new Error("Quantidade de dias de férias superior ao disponível");
    }
    await db.periodoAquisitivo.update({
      where: { id: params.periodoAquisitivoId },
      data: {
        diasDisponiveis:
          periodoAquisitivo.diasDisponiveis + diffDaysAnterior - diffDays,
        diasUsados: periodoAquisitivo.diasUsados - diffDaysAnterior + diffDays,
        status:
          periodoAquisitivo.diasDisponiveis + diffDaysAnterior - diffDays === 0
            ? "Fechado"
            : periodoAquisitivo.status,
      },
    });
  } else {
    // Atualiza os dias disponíveis e o status do período aquisitivo
    await db.periodoAquisitivo.update({
      where: { id: params.periodoAquisitivoId },
      data: {
        diasDisponiveis: periodoAquisitivo.diasDisponiveis - diffDays,
        diasUsados: periodoAquisitivo.diasUsados + diffDays,
        status:
          periodoAquisitivo.diasDisponiveis - diffDays === 0
            ? "Fechado"
            : periodoAquisitivo.status,
      },
    });
  }

  if (params.id) {
    await db.ferias.update({
      where: { id: params.id },
      data: {
        ...params,
      },
    });
  } else {
    await db.ferias.create({
      data: {
        ...params,
      },
    });
  }

  revalidatePath("/vacation");
};
