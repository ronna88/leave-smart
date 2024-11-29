"use server";

import { db } from "@/app/_lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { gerarPeriodosAquisitivos } from "../periodos-aquisitivos";

interface UpsertEmployeeParams {
  id?: string;
  name: string;
  cpf: string;
  dataAdmissao: Date;
}

export const upsertEmployee = async (params: UpsertEmployeeParams) => {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  let dataAdmissaoAlterada = false;

  console.log("debug");
  console.log(params);
  if (params.id) {
    console.log("params.id", params.id);
    const dataAdmissaoExistente = await db.funcionario.findUnique({
      where: { id: params.id },
      select: { dataAdmissao: true },
    });

    dataAdmissaoAlterada =
      dataAdmissaoExistente?.dataAdmissao.toISOString() !==
      new Date(params.dataAdmissao).toISOString();

    if (dataAdmissaoAlterada) {
      await db.$transaction([
        db.ferias.deleteMany({
          where: { funcionarioId: params.id },
        }),
        db.periodoAquisitivo.deleteMany({
          where: { funcionarioId: params.id },
        }),
      ]);
    }

    await db.funcionario.update({
      where: { id: params.id },
      data: {
        ...params,
        ...(dataAdmissaoAlterada && {
          periodosAquisitivos: {
            create: gerarPeriodosAquisitivos(params.dataAdmissao),
          },
        }),
      },
    });
    revalidatePath("/employee");
  } else {
    await db.funcionario.create({
      data: {
        ...params,
        empresa: { connect: { userId } },
        periodosAquisitivos: {
          create: gerarPeriodosAquisitivos(params.dataAdmissao),
        },
      },
    });
  }

  revalidatePath("/employee");
};
