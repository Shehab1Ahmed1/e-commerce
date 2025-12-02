"use client"
import { CategoryType } from '@/types/category.type';
import Image from 'next/image';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react';
export default function CategorySwipper({data}:{data:CategoryType[]}) {
  return (
    <>
         <Swiper spaceBetween={0}
                slidesPerView={4}
                loop={true}
                modules={[Autoplay]}
                autoplay= {{delay:2000}}
                >
                {data.map((category) =><SwiperSlide  key={category._id}>
                    <Image width={500} height={500} src={category.image} alt=''  className='w-full h-[150px] object-cover '/>
                    <p className="text-center">{category.name}</p>
                    </SwiperSlide>)}

            </Swiper>
    </>
  )
}
