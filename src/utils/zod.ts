import * as z from "zod";

export const inputUser = z.object({
  name: z.string().nonempty(),
  email: z.string().email()
})

export type inputUserType = z.infer<typeof inputUser>;

export const inputTodo = z.object({
  title: z.string().nonempty(),
  content: z.string(),
  userId: z.string().nonempty()
})

export const updateTodo = inputTodo.omit({userId:true})

export type inputTodoType = z.infer<typeof inputTodo>;

export type updateTodoType = z.infer<typeof updateTodo>;