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

    console.log("dataAdmissaoExistente", dataAdmissaoExistente);
    console.log("params.dataAdmissao", params.dataAdmissao);
    dataAdmissaoAlterada =
      dataAdmissaoExistente?.dataAdmissao.toISOString() !==
      new Date(params.dataAdmissao).toISOString();

    console.log("dataAdmissaoAlterada", dataAdmissaoAlterada);
    console.log(
      dataAdmissaoExistente?.dataAdmissao !== new Date(params.dataAdmissao),
    );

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
  }

  await db.funcionario.upsert({
    update: {
      ...params,
      empresa: { connect: { userId } },
      ...(dataAdmissaoAlterada && {
        periodosAquisitivos: {
          create: gerarPeriodosAquisitivos(params.dataAdmissao),
        },
      }),
    },
    create: {
      name: params.name,
      cpf: params.cpf,
      dataAdmissao: params.dataAdmissao,
      empresa: { connect: { userId } },
      periodosAquisitivos: {
        create: gerarPeriodosAquisitivos(params.dataAdmissao),
      },
    },
    where: { id: params.id, cpf: params.cpf },
  });

  revalidatePath("/employee");
};
