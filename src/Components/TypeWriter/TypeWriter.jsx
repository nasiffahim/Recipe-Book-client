import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import BannerImg from "../../assets/banner.png";
import Lottie from "lottie-react";
import FoodCarousel2 from "../../../public/food-carousel-2.json";

export default function TypeWriter() {
  const [text] = useTypewriter({
    words: ["BIRIYANI", "DESERT", "PASTA", "FRIED-RICE"],
    loop: 0,
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 1000,
  });

  return (
    <div className="flex justify-center items-center w-7/12 mx-auto">
      <Lottie
        animationData={FoodCarousel2}
        loop={true}
        style={{ width: 300, height: 300 }}
      ></Lottie>
      <div className="w-[50%] flex flex-col justify-center items-center gap-2 text-6xl">
        <h1>FIND A RECIPE</h1>
        <span className="text-red-500">
          {text}
          <Cursor></Cursor>
        </span>
      </div>
    </div>
  );
}
