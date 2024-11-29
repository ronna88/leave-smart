import { z } from "zod";

export const deleteEmployeeSchema = z.object({
  employeeId: z.number(),
});

export type DeleteEmployeeSchema = z.infer<typeof deleteEmployeeSchema>;
