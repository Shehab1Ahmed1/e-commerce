import * as z from "zod";

export const registerSchema = z.object({
  name: z.string().nonempty("this field can't be empty").min(2,"minimum length is 2 characters").max(10,"maximum length is 10 characters"),
  email: z.email().nonempty("this field can't be empty") ,
  password:z.string().nonempty("this field can't be empty").min(6,"minimum length is 6 characters").max(20,"maximum length is 20 characters"),
  rePassword:z.string().nonempty("this field can't be empty").min(6,"minimum length is 6 characters").max(20,"maximum length is 20 characters"),
  phone:z.string().regex(/^(2|\+2){0,1}01[0125]{1}[0-9]{8}$/,"phone number must be Egyptian").nonempty("this field can't be empty"),
}).refine((object)=>object.password===object.rePassword,{path:["rePassword"] , error:"Passwords do not match"});

export type registerSchemaType =z.infer<typeof registerSchema>