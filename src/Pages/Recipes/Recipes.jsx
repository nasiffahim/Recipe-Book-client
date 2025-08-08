import React from "react";
import Recipe from "../Recipe/Recipe";

export default function Recipes({ data }) {
  return (
    <div className="bg-gray-400">
      <div className="w-9/12 mx-auto py-18 space-y-14">
        <h1 className="text-center text-6xl font-extrabold">
          Popular Recipes People Likes
        </h1>
        <div className="grid grid-cols-3 gap-6">
          {data.slice(0, 6).map((recipe) => (
            <Recipe key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
}
