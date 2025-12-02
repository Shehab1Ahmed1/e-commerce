
import { ProductType } from '@/types/product.type'
import AddToCartBtn from '../AddToCartBtn/AddToCartBtn'
import Image from 'next/image'

export default function Details({data}:{data:ProductType}) {
  return (
    <>
        <div className="container w-full lg:w-[90%] mx-auto p-4 flex flex-wrap items-center">
            <div className="w-[60%] mx-auto md:w-1/4">
                <div className="p-4">
                    <Image src={data.imageCover} alt={data.title} width={500} height={500} className="w-full" />
                </div>
            </div>
            <div className="w-full md:w-3/4">
                <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">{data.title}</h1>
                    <p className="">{data.description}</p>
                    <p className="text-emerald-600 my-2">{data.category.name}</p>
                    <div className="flex justify-between items-center w-full my-4">
                        <span className="">{data.price} EGP</span>
                        <span className="  ">{data.ratingsAverage} <i className='fas fa-star text-yellow-500'></i></span>
                    </div>
                    <AddToCartBtn id={data.id} />
                </div>
            </div>
        </div>
    </>
  )
}
