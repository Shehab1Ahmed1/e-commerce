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
import { zodResolver } from "@hookform/resolvers/zod";
import {useParams} from "next/navigation";
import { useForm } from "react-hook-form";
import { checkoutSchema, checkoutSchemaType } from "@/schema/checkout.schema";
import onlinePayment from "@/api/CheckoutAction/onlineCheckout.action";
import { useEffect, useState } from "react";
export default function Checkout() {
  const {cartId}:{cartId:string}= useParams()
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);
  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkoutSchema),
  });
  console.log(form.control);

  async function handleCheckout(values: checkoutSchemaType) {

    const res = await onlinePayment(cartId , values)
    if (res.status==="success"){
      setRedirectUrl(res.session.url);
    }
  }
  useEffect(() => {
    if (redirectUrl) {
      window.location.href= redirectUrl;
    }
  }, [redirectUrl]);
  return (
    <>
      <div className="w-1/2 mx-auto my-12">
        <h1 className="text-3xl text-center font-bold mb-8">Checkout Now</h1>
        <Form {...form}>
          <form
            action=""
            onSubmit={form.handleSubmit(handleCheckout)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Details </FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone </FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City </FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="mt-4 cursor-pointer w-full">Pay Now</Button>
          </form>
        </Form>
      </div>
    </>
  );
}
