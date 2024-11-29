"use server";

import { db } from "@/app/_lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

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
  await db.funcionario.upsert({
    update: {
      ...params,
      empresa: { connect: { userId } },
    },
    create: {
      name: params.name,
      cpf: params.cpf,
      dataAdmissao: params.dataAdmissao,
      empresa: { connect: { userId } },
    },
    where: { id: params.id, cpf: params.cpf },
  });

  revalidatePath("/employee");
};
