import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().trim().min(1, "Введите название книги"),
  author: z.string().trim().min(1, "Введите автора"),
  genre: z.string().trim(),
  status: z.enum(["planned", "reading", "finished"]),
  rating: z.number().int().min(1).max(5).nullable(),
  note: z.string().trim(),
});