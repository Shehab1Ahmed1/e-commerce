
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from 'next/link'
import Image from 'next/image'
import {ProductType} from "@/types/product.type"
import AddToCartBtn from '../AddToCartBtn/AddToCartBtn'
export default function SingleProduct({product}:{product:ProductType}) {
  return (
    <div  className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5'>
            <div className="prod p-4">
                <Card className='gap-2 p-2'>
                  <Link href={`products/${product.id}`}>
                    <CardHeader>
                    <CardTitle >
                        <Image src={product.imageCover} alt="" width={500} height={500}/>
                    </CardTitle>
                    <CardDescription className='text-emerald-500'>{product.category.name}</CardDescription>
                    </CardHeader>
                    <CardContent className='font-semibold'>
                    <p className='line-clamp-1'>{product.title}</p>
                    </CardContent>
                    <CardFooter className=''>
                    <div className="flex justify-between items-center w-full">
                        <span className="">{product.price} EGP</span>
                        <span className="  ">{product.ratingsAverage} <i className='fas fa-star text-yellow-500'></i></span>
                    </div>
                    </CardFooter>
                  </Link>
                    <AddToCartBtn id={product.id} />
                </Card>
            </div>
          </div>
  )
}
