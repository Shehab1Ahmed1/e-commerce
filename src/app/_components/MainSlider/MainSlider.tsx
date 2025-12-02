"use client"
import img1 from '../../../../public/images/slider-image-1.jpeg'
import img2 from '../../../../public/images/slider-image-2.jpeg'
import img3 from '../../../../public/images/slider-image-3.jpeg'
import img4 from '../../../../public/images/banner-4.jpeg'
import img5 from '../../../../public/images/grocery-banner-2.jpeg'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'
export default function MainSlider() {
  return (
    <div className='container w-[90%] mx-auto my-4 flex'>
        <div className="w-3/4">
            <Swiper
                spaceBetween={0}
                slidesPerView={1}
                loop={true}
                modules={[Autoplay]}
                autoplay= {{delay:2000,pauseOnMouseEnter:true}}
                >
                <SwiperSlide><Image src={img1} alt=''  className='w-full object-cover h-[400px]'/></SwiperSlide>
                <SwiperSlide><Image src={img4} alt=''  className='w-full object-cover h-[400px]'/></SwiperSlide>
                <SwiperSlide><Image src={img5} alt=''  className='w-full object-cover h-[400px]'/></SwiperSlide>

            </Swiper>
        </div>
        <div className="w-1/4">
            <Image src={img2} alt=''  className='w-full object-cover h-[200px]'/>
            <Image src={img3} alt=''  className='w-full object-cover h-[200px]'/>
        </div>
    </div>
  )
}
