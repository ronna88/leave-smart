"use server";

import { auth } from "@clerk/nextjs/server";
import { upsertCompanySchema } from "./schema";
import { db } from "@/app/_lib/prisma";
import { revalidatePath } from "next/cache";

interface UpsertCompanyProps {
  id?: number;
  name: string;
  cnpj: string;
  address: string;
  phone: string;
  email: string;
}

export const upsertCompany = async (params: UpsertCompanyProps) => {
  console.log("upsertCompany", params);
  upsertCompanySchema.parse(params);
  console.log("params", params);
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id, ...restParams } = params;
  await db.empresa.upsert({
    where: { userId },
    update: { ...restParams, userId },
    create: { ...restParams, userId },
  });
  revalidatePath("/company");
};
