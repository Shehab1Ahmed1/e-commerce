"use client";
import  { useContext } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { CartContext } from "@/context/CartContext";
export default function Navbar() {
  const cartContext = useContext(CartContext);
  if (!cartContext) throw new Error("not Exist");
  const { numberOfCartItem } = cartContext;
  const { data: session} = useSession();
  function logout() {
    signOut({ callbackUrl: "/login" });
  }
  return (
    <nav className="bg-emerald-600">
      <div className="container w-full lg:w-[90%]  mx-auto p-4  text-white flex flex-col lg:flex-row justify-between items-center gap-4">
        <div className="left-content ">
          <ul className="flex items-center gap-2 lg:gap-8">
            <li className="text-xl flex items-center gap-1">
              <Link href="/">
                <i className="fa-solid fa-cart-shopping" />
                FreshCard
              </Link>
            </li>
            <li className="">
              <Link href="/">Home</Link>
            </li>
            {session && (
              <li className="">
                <Link className="relative" href="/cart">
                  Cart{" "}
                  {numberOfCartItem > 0 ? (
                    <span className=" absolute -top-2.5 -end-2.5 bg-white text-emerald-600 size-4 flex justify-center items-center  rounded-full text-[10px] ">
                      {numberOfCartItem}
                    </span>
                  ) : (
                    ""
                  )}
                </Link>
              </li>
            )}
            <li className="">
              <Link href="/products">Products</Link>
            </li>
            <li className="">
              <Link href="/categories">Categories</Link>
            </li>
            <li className="">
              <Link href="/brands">Brands</Link>
            </li>
          </ul>
        </div>
        <div className="right-content">
          <ul className="flex gap-2">
            {!session ? (
              <>
                <li className="">
                  <i className="fab fa-facebook"></i>
                </li>
                <li className="">
                  <i className="fab fa-twitter"></i>
                </li>
                <li className="">
                  <i className="fab fa-instagram"></i>
                </li>
                <li className="">
                  <i className="fab fa-tiktok"></i>
                </li>
                <li className="">
                  <i className="fab fa-linkedin"></i>
                </li>
                <li className="">
                  <Link href="/register">Register</Link>
                </li>
                <li className="">
                  <Link href="/login">Login</Link>
                </li>
              </>
            ) : (
              <>
                <li className="">
                  <span className="cursor-pointer" onClick={logout}>
                    Signout
                  </span>
                </li>
                {session && <li className="">Hi {session?.user.name}</li>}
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
