import React, { use, useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { MdDeleteOutline, MdEdit, MdRemoveRedEye } from "react-icons/md";
import Swal from "sweetalert2";
import EditRecipe from "../EditRecipe/EditRecipe";
import { AuthContext } from "../../Provider/AuthProvider";
import { AiOutlineLike } from "react-icons/ai";

export default function MyRecipes() {
  const { user } = use(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    if (user?.email) {
      fetch(
        `https://recipe-book-server-sigma-six.vercel.app/my-recipes?email=${user.email}`
      )
        .then((res) => res.json())
        .then((data) => setRecipes(data))
        .catch((err) => console.error("Failed to fetch recipes", err));
    }
  }, [user?.email]);

  const handleEditClick = (recipe) => {
    setSelectedRecipe(recipe);
    setEditModalOpen(true);
  };

  const handleSave = (updatedRecipe) => {
    setRecipes((prevRecipes) =>
      prevRecipes.map((r) => (r._id === updatedRecipe._id ? updatedRecipe : r))
    );
  };

  const handleDelete = (_id) => {
    console.log("Trying to delete recipe with ID:", _id); // Debug log

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://recipe-book-server-sigma-six.vercel.app/recipes/${_id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            console.log("Delete response:", data); // Debug log

            if (data.deletedCount) {
              setRecipes((prevRecipes) =>
                prevRecipes.filter((recipe) => recipe._id !== _id)
              );
              Swal.fire("Deleted!", "Your Recipe has been deleted.", "success");
            } else {
              Swal.fire("Error", "Failed to delete the recipe", "error");
            }
          })
          .catch((err) => {
            console.error("Delete failed:", err);
            Swal.fire("Error", "Something went wrong while deleting", "error");
          });
      }
    });
  };

  return (
    <div className="w-11/12 mx-auto my-10">
      <h1 className="font-extrabold text-center text-4xl mb-8">My Recipes</h1>
      <div className="grid grid-cols-2 gap-6">
        {recipes.map((recipe) => (
          <div className="flex justify-between items-center gap-5 border-2 rounded-2xl pl-4">
            <div className="w-[40%]">
              <figure>
                <img
                  src={recipe.photo}
                  alt=""
                  className="w-full h-[220px] object-cover"
                />
              </figure>
            </div>

            <div className="space-y-4 w-[50%] py-3">
              <h2 className="card-title text-3xl font-extrabold">
                {recipe.recipeTitle}
              </h2>
              <p className="text-lg">
                <span className="font-extrabold">Cuisine Type: </span>
                {recipe.cuisineType} |{" "}
                <span className="font-extrabold">Cooking Time: </span>
                {recipe.preparationTime} Hr
              </p>
              <p className="text-lg">
                <span className="font-bold">Ingredients:</span>{" "}
                {recipe.ingredients}
              </p>
              <p className="text-lg truncate w-[80%]">
                <span className="font-bold">Instructions:</span>{" "}
                {recipe.instructions}
              </p>
              <p className="flex items-center text-lg gap-2">
                <AiOutlineLike />
                {recipe.likes}
              </p>
            </div>
            <div className="w-[10%]">
              <div className="card-actions flex flex-col justify-between items-center space-y-4">
                <Link to={`/recipe/${recipe._id}`}>
                  <div className="p-2 bg-[#D2B48C] rounded text-white cursor-pointer">
                    <MdRemoveRedEye />
                  </div>
                </Link>
                <div
                  onClick={() => handleEditClick(recipe)}
                  className="p-2 bg-[#3C393B] rounded text-white cursor-pointer"
                >
                  <MdEdit />
                </div>
                <div
                  onClick={() => handleDelete(recipe._id)}
                  className="p-2 bg-[#EA4744] rounded text-white cursor-pointer"
                >
                  <MdDeleteOutline />
                </div>
              </div>
            </div>
          </div>
        ))}

        <EditRecipe
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          recipe={selectedRecipe}
          onSave={handleSave}
        />
      </div>
    </div>
  );
}
