import * as z from "zod";

export const loginSchema = z.object({
  email: z.email().nonempty("this field can't be empty") ,
  password:z.string().nonempty("this field can't be empty").min(6,"minimum length is 6 characters").max(20,"maximum length is 20 characters"),
})

export type loginSchemaType =z.infer<typeof loginSchema>