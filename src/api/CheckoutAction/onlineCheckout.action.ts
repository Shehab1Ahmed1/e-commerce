"use server";

import getMyToken from "@/app/utilities/getMyToken";
import { checkoutSchemaType } from "@/schema/checkout.schema";

export default async function onlinePayment(
  cartId: string,
  formValues: checkoutSchemaType
) {
  const token = await getMyToken();
  if (!token) throw new Error("please login");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${process.env.NEXT_URL}`,
    {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shippingAddress: formValues,
      }),
    }
  );
  const payload = await res.json();
  return payload;
}
