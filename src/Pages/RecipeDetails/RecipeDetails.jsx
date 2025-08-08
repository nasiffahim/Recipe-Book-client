import React, { use, useEffect, useState } from "react";
import { AiOutlineLike } from "react-icons/ai";
import { useParams } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

export default function RecipeDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [likeCount, setLikeCount] = useState(0);
  const { user } = use(AuthContext);

  useEffect(() => {
    fetch("https://recipe-book-server-sigma-six.vercel.app/recipes")
      .then((res) => res.json())
      .then((allData) => {
        const matchedRecipe = allData.find((recipe) => recipe?._id == id);
        setData(matchedRecipe);
        setLikeCount(matchedRecipe?.likes || 0);
      });
  }, [id]);

  const handleLike = async () => {
    try {
      console.log("Like button clicked, current count:", likeCount);
      
      const res = await fetch(`https://recipe-book-server-sigma-six.vercel.app/recipes/${id}/like`, {
        method: "PATCH",
      });
      
      if (res.ok) {
        const allRecipesRes = await fetch("https://recipe-book-server-sigma-six.vercel.app/recipes");
        const allRecipes = await allRecipesRes.json();
        const updatedRecipe = allRecipes.find((recipe) => recipe?._id == id);
        
        if (updatedRecipe) {
          setLikeCount(updatedRecipe.likes || 0);

          setData(prevData => ({
            ...prevData,
            likes: updatedRecipe.likes || 0
          }));
        }
      } else {
        console.error("Failed to like recipe, status:", res.status);
        const errorText = await res.text();
        console.error("Error response:", errorText);
      }
    } catch (error) {
      console.error("Error liking recipe:", error);
    }
  };

  if (!data) return <p>Loading...</p>;

  const {
    categories,
    cuisineType,
    ingredients,
    instructions,
    photo,
    preparationTime,
    recipeTitle,
  } = data;

  const isOwner = data?.email === user?.email;

  return (
    <div>
      <div className="w-11/12 mx-auto py-18 flex flex-col gap-10">
        <div>
          <img src={photo} alt="" className="w-full h-[80vh] object-cover" />
        </div>

        <div className="w-full h-full">
          <div className="flex justify-between">
            <div className="w-[60%] space-y-6">
              <h2 className="card-title text-5xl font-extrabold mt-7">
                {recipeTitle}
              </h2>

              <p className="text-xl mt-4">
                <span className="font-extrabold">Cuisine Type: </span>
                {cuisineType} |{" "}
                <span className="font-extrabold">Cooking Time: </span>
                {preparationTime} Hr
              </p>

              <div className="flex items-center gap-4 mt-4">
                <h1 className="text-xl font-extrabold">Category:</h1>
                <ul className="flex flex-wrap gap-2">
                  {categories?.map((cat, index) => (
                    <li
                      key={index}
                      className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium shadow-sm"
                    >
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xl mt-4">
                <span className="font-extrabold text-black">Ingredients: </span>
                {ingredients}
              </p>
            </div>

            {isOwner ? (
              ""
            ) : (
              <div className="mt-7 w-[40%] flex flex-col items-center space-y-6">
                <h1 className="text-center text-4xl">
                  Liked the recipe? <br />
                  Leave a Like to let us know
                </h1>
                <div
                  className="text-center text-4xl cursor-pointer hover:text-blue-600 transition"
                  onClick={handleLike}
                >
                  <AiOutlineLike />
                  <p className="text-xl mt-2">{likeCount} Likes</p>
                </div>
              </div>
            )}
          </div>

          <p className="text-xl mt-7">
            <span className="font-extrabold text-black">Instructions: </span>
            {instructions}
          </p>
        </div>
      </div>
    </div>
  );
}