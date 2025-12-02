// "use client"

// import getLoggedUserCart from "@/api/CartActions/getUserCart.action";

// import {createContext, ReactNode, useEffect, useState} from "react"

// export const CartContext =createContext();
// export default  function CartContextProvider({children}){
//     const [numberOfCartItem, setNumberOfCartItem] = useState()
//     async function getUserCart() {
//         try{
//             let res = await getLoggedUserCart()
//             console.log(res)
//             if(res.status==="success"){
//                 let sum=0;
//                 res.data.products.forEach((product) => {
//                     sum +=product.count
//                 });
//                 setNumberOfCartItem(sum)
//             }
//         }catch(err){
//             console.log("not login")
//         }
//     }
//     useEffect(()=>{getUserCart()},[])
//     return <CartContext.Provider value={{numberOfCartItem, setNumberOfCartItem}}>
//         {children}
//     </CartContext.Provider>
// }


"use client";

import getLoggedUserCart from "@/api/CartActions/getUserCart.action";
import { createContext, ReactNode, useEffect, useState } from "react";

export interface CartContextType {
  numberOfCartItem: number;
  setNumberOfCartItem: React.Dispatch<React.SetStateAction<number>>;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);
interface CartContextProviderProps {
  children: ReactNode;
}

export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItem, setNumberOfCartItem] = useState<number>(0);

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();

      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        if(!sum) {setNumberOfCartItem(sum)};
      }
    } catch (err) {
      console.log("not login",err);
    }
  }

 useEffect(() => {
    const fetchCart = async ()=>{await getUserCart();}
    fetchCart()
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setNumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}
