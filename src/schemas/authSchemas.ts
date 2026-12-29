import { z } from "zod";

export const userBodySchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(72), // bcrypt ignores anything past 72 bytes
});
