import { z } from "zod";

export const upsertCompanySchema = z.object({
  name: z.string(),
  cnpj: z.string(),
  address: z.string(),
  phone: z.string(),
  email: z.string(),
});
