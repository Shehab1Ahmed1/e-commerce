"use client";

import { useContext, useEffect, useState } from "react";
import getLoggedUserCart from "@/api/CartActions/getUserCart.action";
import RemoveItemFromCart from "@/api/CartActions/removeCartItem.action";
import { toast } from "sonner";
import updateCartQuantity from "@/api/CartActions/updateCartQuantity.action";
import { Button } from "@/components/ui/button";
import ClearCart from "@/api/CartActions/clearCartItem.action";
import { CartContext} from "@/context/CartContext";
import { CartProductType } from "@/types/cart.type";
import Link from "next/link";
import Image from "next/image";
// import { CartProductType } from "@/types/cartProduct.type";

export default function Cart() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removeDesiable, setRemoveDesiable] = useState(false);
  const [updateDesiable, setUpdateDesiable] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const [total, setTotal] = useState(0);
  const [cartId, setCartId] = useState("");
  const cartContext = useContext(CartContext);
  if (!cartContext) throw new Error("not Exist");
  const { numberOfCartItem, setNumberOfCartItem } = cartContext;
  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();

      if (res.status === "success") {
        setCartId(res.cartId);
        setTotal(res.data.totalCartPrice);
        setProducts(res?.data?.products);
        setIsLoading(false);
      }
    } catch (err) {
      setIsLoading(false);
      console.log(err);
    }
  }

  async function deleteProduct(id: string, count: number) {
    setRemoveDesiable(true);
    const res = await RemoveItemFromCart(id);
    if (res.status === "success") {
      setProducts(res.data.products);
      toast.success("Product Deleted Successfully", {
        position: "top-center",
        duration: 2000,
      });
      setTotal(res.data.totalCartPrice);
      setNumberOfCartItem(numberOfCartItem - count);
      setRemoveDesiable(false);
    } else {
      toast.error("Can't delete this product now ", {
        position: "top-center",
        duration: 2000,
      });
      setRemoveDesiable(false);
    }
  }

  async function updateProduct(id: string, count: number, sign: string) {
    setCurrentId(id);
    setUpdateDesiable(true);
    setLoadingUpdate(true);
    const res = await updateCartQuantity(id, count);
    if (res?.status === "success") {
      setProducts(res?.data?.products);
      toast.success("Quantity updated successfully", {
        position: "top-center",
      });
      if (sign === "-") setNumberOfCartItem(numberOfCartItem - 1);
      else setNumberOfCartItem(numberOfCartItem + 1);
      setTotal(res.data.totalCartPrice);
      setUpdateDesiable(false);
      setLoadingUpdate(false);
    } else {
      toast.success("can't update quantity", { position: "top-center" });
      setUpdateDesiable(false);
      setLoadingUpdate(false);
    }
  }

  async function clear() {
    const res = await ClearCart();
    if (res?.message === "success") {
      setProducts([]);
    }
  }

  useEffect(() => {
    const fetchCart = async ()=>{await getUserCart();}
    fetchCart()
  }, []);

  if (isLoading) {
    return (
      <h1 className="text-center text-[22px] font-semibold my-12 text-slate-900">
        Loading...
      </h1>
    );
  }
  return (
    <>
      {products?.length > 0 ? (
        <div className="w-6/7 lg:w-2/3  mx-auto my-12">
          <div className="flex justify-end">
            <Button
              onClick={clear}
              className="cursor-pointer my-4 bg-red-600 hover:bg-red-700"
            >
              Clear Cart Item
            </Button>
          </div>
          <h1 className="text-center text-2xl font-bold text-emerald-600 my-4">
            Total Cart Price : {total}
          </h1>
          <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
            <table className="w-full text-sm text-left rtl:text-right text-body">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    Image
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium text-center">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="">
                {products?.map((product: CartProductType) => (
                  <tr
                    key={product._id}
                    className="  bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                  >
                    <td className="p-4">
                      <Image
                        src={product.product.imageCover}
                        className="w-16 md:w-24 max-w-full max-h-full "
                        alt={product.product.title}
                        width={500}
                        height={500}
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold  text-heading ">
                      <span>{product.product.title}</span>
                    </td>
                    <td className="px-6 py-4">
                      <form className="max-w-xs mx-auto">
                        <label htmlFor="counter-input-1" className="sr-only">
                          Choose quantity:
                        </label>
                        <div className="relative flex items-center justify-center ">
                          <button
                            disabled={updateDesiable || removeDesiable}
                            onClick={() =>
                              updateProduct(
                                product.product.id,
                                product.count - 1,
                                "-"
                              )
                            }
                            type="button"
                            id="decrement-button-1"
                            data-input-counter-decrement="counter-input-1"
                            className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6 disabled:text-gray-400 "
                          >
                            {product.count === 1 ? (
                              <i
                                className={`fa-solid fa-trash
                              text-[12px]  ${
                                updateDesiable || removeDesiable
                                  ? "text-gray-400"
                                  : "text-red-600"
                              } `}
                              ></i>
                            ) : (
                              <svg
                                className="w-3 h-3 text-heading"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 12h14"
                                />
                              </svg>
                            )}
                          </button>
                          {loadingUpdate && currentId === product.product.id ? (
                            <i className="fas fa-spinner fa-spin mx-1"></i>
                          ) : (
                            <span className="font-medium mx-2">
                              {product.count}
                            </span>
                          )}
                          <button
                            disabled={updateDesiable || removeDesiable}
                            onClick={() =>
                              updateProduct(
                                product.product.id,
                                product.count + 1,
                                "+"
                              )
                            }
                            type="button"
                            id="increment-button-1"
                            data-input-counter-increment="counter-input-1"
                            className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6 disabled:text-gray-400  "
                          >
                            <svg
                              className="w-3 h-3 text-heading"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              width={24}
                              height={24}
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 12h14m-7 7V5"
                              />
                            </svg>
                          </button>
                        </div>
                      </form>
                    </td>
                    <td className="px-6 py-4 font-semibold text-heading">
                      <span>{product.price * product.count} EGP</span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        disabled={updateDesiable || removeDesiable}
                        onClick={() =>
                          deleteProduct(product.product.id, product.count)
                        }
                        className="text-red-500 font-semibold cursor-pointer  disabled:text-gray-400 "
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={`/checkout/${cartId}`}>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full cursor-pointer my-5">
              Checkout Now
            </Button>
          </Link>
        </div>
      ) : (
        <h1 className="text-center text-[22px] font-semibold my-12 text-red-600">
          No Products added yet!
        </h1>
      )}
    </>
  );
}
