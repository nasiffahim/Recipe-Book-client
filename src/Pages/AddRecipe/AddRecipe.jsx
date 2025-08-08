import React, { use } from "react";
import Swal from "sweetalert2";
import FormBg from "../../assets/formbg.jpg";
import { AuthContext } from "../../Provider/AuthProvider";

export default function AddRecipe() {
  const { user } = use(AuthContext);
  const categoriesList = ["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"];

  const handleAddRecipe = (event) => {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const checkedCategories = form.querySelectorAll(
      'input[name="categories"]:checked'
    );
    const categories = Array.from(checkedCategories).map((el) => el.value);
    const newRecipes = {
      ...Object.fromEntries(formData.entries()),
      categories,
      preparationTime: Number(formData.get("preparationTime")),
      email: user?.email || "", // include user email
    };

    fetch("https://recipe-book-server-sigma-six.vercel.app/recipes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newRecipes),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Recipe Added Successfully",
            icon: "success",
            draggable: true,
          });
        }
      });
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-10"
      style={{ backgroundImage: `url(${FormBg})` }}
    >
      {/* Blur and overlay layer */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-xs z-0"></div>

      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-4xl">
        <h1 className="text-3xl font-extrabold text-center mb-2">
          Add Your Favorite Recipe
        </h1>
        <p className="text-xl text-center mb-6">
          Share your favorite recipes with others. Add the recipe information
          using this form and let everyone enjoy it!
        </p>

        <form
          onSubmit={handleAddRecipe}
          className="rounded-2xl p-6 bg-white/50 backdrop-blur-sm shadow-lg space-y-6"
        >
          <fieldset className="p-2">
            <label className="text-xl font-semibold">Recipe Title</label>
            <input
              type="text"
              name="recipeTitle"
              className="input w-full"
              placeholder="Recipe Title"
              required
            />
          </fieldset>

          <fieldset className="p-2">
            <label className="text-xl font-semibold">Recipe Photo URL</label>
            <input
              type="text"
              name="photo"
              className="input w-full"
              placeholder="Photo URL"
              required
            />
          </fieldset>

          <fieldset className="p-2">
            <label className="text-xl font-semibold">Ingredients</label>
            <input
              type="text"
              name="ingredients"
              className="input w-full"
              placeholder="Ingredients Name"
              required
            />
          </fieldset>

          <fieldset className="p-2">
            <label className="text-xl font-semibold">Instructions</label>
            <textarea
              name="instructions"
              className="rounded p-2 bg-white w-full"
              placeholder="Instructions"
              rows={4}
              required
            ></textarea>
          </fieldset>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <fieldset className="p-2">
              <label className="text-xl font-semibold">Categories</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {categoriesList.map((category) => (
                  <label key={category} className="flex items-center gap-1">
                    <input name="categories" value={category} type="checkbox" />
                    {category}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="p-2">
              <label className="text-xl font-semibold">Cuisine Type</label>
              <select
                name="cuisineType"
                className="w-full p-2 rounded bg-white"
              >
                <option value="American">American</option>
                <option value="Italian">Italian</option>
                <option value="Mexican">Mexican</option>
                <option value="Indian">Indian</option>
                <option value="Chinese">Chinese</option>
              </select>
            </fieldset>

            <fieldset className="p-2">
              <label className="text-xl font-semibold">Preparation Time</label>
              <input
                type="number"
                min="0"
                name="preparationTime"
                className="w-full bg-white p-2 rounded"
                required
              />
            </fieldset>
          </div>

          <div className="flex justify-center">
            <input
              type="submit"
              className=" px-6 py-2 bg-black text-white text-xl font-semibold rounded cursor-pointer"
              value="Add Recipe"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
