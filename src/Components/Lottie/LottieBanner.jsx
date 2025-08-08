import React from "react";
import Lottie from "lottie-react";
import FoodCarousel from "../../../public/food-carousel.json";
import FoodCarousel2 from "../../../public/food-carousel-2.json";
import FoodCarousel3 from "../../../public/food-carousel-3.json";
import FoodCarousel4 from "../../../public/food-carousel-4.json";
import { Link } from "react-router";

export default function LottieBanner() {
  return (
    <div className="w-full flex justify-center items-center gap-10">
      <div className="bg-gray-300 w-full flex justify-center rounded-r-full">
        <Lottie
          animationData={FoodCarousel3}
          loop={true}
          style={{ width: 300, height: 300 }}
        ></Lottie>
      </div>

      <div className="w-full">
        <h1 className="text-5xl font-extrabold mb-4">Find Recipes To Your Choice</h1>
        <p className="text-xl mb-8">Handpickted recipes from over the world here at our site</p>
        <Link to="/all-recipe">
            <button className="btn bg-black text-xl rounded text-white">See Recipes</button>
        </Link>
      </div>
      {/* <Lottie
        animationData={FoodCarousel4}
        loop={true}
        style={{ width: 300, height: 300 }}
      ></Lottie> */}
    </div>
  );
}
