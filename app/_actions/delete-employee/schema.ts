import { z } from "zod";

export const deleteEmployeeSchema = z.object({
  employeeId: z.string(),
});

export type DeleteEmployeeSchema = z.infer<typeof deleteEmployeeSchema>;
