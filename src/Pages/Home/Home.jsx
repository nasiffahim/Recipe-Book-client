import React from "react";
import { useLoaderData } from "react-router";
import Recipes from "../Recipes/Recipes";
import Banner from "../../Components/Banner/Banner";
import LottieBanner from "../../Components/Lottie/LottieBanner";
import TypeWriter from "../../Components/TypeWriter/TypeWriter";

export default function Home() {
  const data = useLoaderData();

  return (
    <div>
      <Banner />
      <TypeWriter />
      <Recipes data={data} />
      <LottieBanner />
    </div>
  );
}
