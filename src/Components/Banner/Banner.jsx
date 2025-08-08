import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import Slider1 from "../../assets/slider1.png";
import Slider2 from "../../assets/slider2.png";
import Slider3 from "../../assets/slider3.png";
import Slider4 from "../../assets/slider4.png";
import Slider5 from "../../assets/slider5.png";
import './Banner.css';


export default function Banner() {

  return (
    <div className="">
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        initialSlide={2}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        slidesPerView={'auto'}
        speed={600}
        preventClicks={true}
        coverflowEffect={{
          rotate: 0,
          stretch: 80,
          depth: 350,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={false}
        modules={[EffectCoverflow, Autoplay]}
        className="w-full"
      >
        <SwiperSlide>
          <img src={Slider1} alt="" className="rounded-xl" />          
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slider2} alt="" className="rounded-xl" />          
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slider3} alt="" className="rounded-xl" />          
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slider4} alt="" className="rounded-xl" />          
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slider5} alt="" className="rounded-xl" />          
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
