import z from "zod";

export const todoSchema = z.object({
  task: z.string().min(3, { message: "Task minimal harus 3 karakter!" }),
});

export type TodoInput = z.infer<typeof todoSchema>;
