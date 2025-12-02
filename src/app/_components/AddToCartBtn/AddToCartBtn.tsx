"use client"
import AddToCart from "@/api/CartActions/addToCart.action";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import React, { useContext, useState } from "react";
import { toast } from "sonner";

export default function AddToCartBtn({id}:{id:string}) {
  const cartContext =useContext(CartContext)
  if(!cartContext) throw new Error("not Exist")
  const {numberOfCartItem,setNumberOfCartItem} =cartContext
  const [addToCartDesible, setAddToCartDesible] = useState(false)
    async function checkAddproduct(id:string){
      setAddToCartDesible(true)
        const res =await AddToCart(id)
        if(res.status==="success"){
          toast.success("Product Added Successfully",{position:"top-center"})
          setNumberOfCartItem(numberOfCartItem+1)
          setAddToCartDesible(false)
        }
        else{
          toast.error(res.message,{position:"top-center"})
          setAddToCartDesible(false)
        }
    }

  return (
    <Button
      disabled ={addToCartDesible}
      onClick={()=>checkAddproduct(id)}
      className="my-2 cursor-pointer w-full"
    >
      {!addToCartDesible?<span>Add to Cart</span>
      :<i className="fas fa-spinner fa-spin"></i>}
    </Button>
  );
}
