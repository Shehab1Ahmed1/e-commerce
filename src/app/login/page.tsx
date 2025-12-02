"use client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { loginSchema, loginSchemaType } from "@/schema/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {signIn} from "next-auth/react"
import { useEffect, useState } from "react";
export default function Login() {
  const [responseOk, setResponseOk] = useState<boolean>(false)
  const form = useForm<loginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });
  async function handleLogin(values: loginSchemaType) {
    // await axios
    //   .post("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
    //   .then((res) => {
    //     if (res.data.message === "success") {
    //       toast.success("Login successful", { position: "top-center" });
    //     }
    //     router.push("/");
    //   })
    //   .catch((err) => {
    //     toast.error(err.response.data.message, { position: "top-center" });
    //   });
    const response=await signIn("credentials",{
      password:values.password,
      email:values.email,
      redirect:false,
      callbackUrl:"/"
    })

    if(response?.ok){
      toast.success("Login successful",{ position: "top-center" })
      console.log(response)
      setResponseOk(true)



    }
    else{toast.error(response?.error,{ position: "top-center" })}
  }
  useEffect(()=>{
    if(responseOk) window.location.href="/"
  },[responseOk])
  return (
    <>
      <div className="w-1/2 mx-auto my-12">
        <h1 className="text-3xl text-center font-bold mb-8">Login</h1>
        <Form {...form}>
          <form
            action=""
            onSubmit={form.handleSubmit(handleLogin)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email </FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password </FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="mt-4 cursor-pointer w-full">Login Now</Button>
          </form>
        </Form>
      </div>
    </>
  );
}
