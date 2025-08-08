import React from "react";
import { AiOutlineLike } from "react-icons/ai";
import { Link, useLoaderData } from "react-router";

export default function AllRecipe() {
  const data = useLoaderData();

  return (
    <div className="w-11/12 mx-auto my-10">
      <h1 className="text-center text-4xl font-extrabold mb-7">All Recipes</h1>
      <div className="grid grid-cols-4 gap-6">
        {data.map((recipe) => (
          <div className="card bg-base-100 shadow-sm">
            <figure>
              <img
                src={recipe.photo}
                alt=""
                className="w-full h-[220px] object-cover"
              />
            </figure>
            <div className="card-body space-y-1">
              <h2 className="card-title text-3xl font-extrabold">
                {recipe.recipeTitle}
              </h2>
              <p className="text-base">
                <span className="font-extrabold">Cuisine: </span>
                {recipe.cuisineType} |{" "}
                <span className="font-extrabold">Cooking Time: </span>
                {recipe.preparationTime} Hr
              </p>
              <p className="text-base"><span className="font-bold">Ingredients:</span> {recipe.ingredients}</p>
              <p className='flex items-center text-base gap-2'><AiOutlineLike />{recipe.likes}</p>

              <Link to={`/recipe/${recipe._id}`}>
                <div className="card-actions ">
                  <button className="btn bg-black text-white w-full text-xl font-semibold pt-6 pb-6">
                    View More
                  </button>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
