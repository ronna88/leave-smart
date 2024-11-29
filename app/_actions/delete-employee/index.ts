"use server";

import { db } from "@/app/_lib/prisma";
import { DeleteEmployeeSchema } from "./schema";
import { revalidatePath } from "next/cache";

export const deleteEmployee = async ({ employeeId }: DeleteEmployeeSchema) => {
  await db.funcionario.delete({
    where: {
      id: employeeId,
    },
  });
  revalidatePath("/employee");
  revalidatePath("/");
};
