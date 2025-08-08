import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function EditRecipe({ isOpen, onClose, recipe, onSave }) {
  const [formData, setFormData] = useState({});
  const categoriesList = ["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"];

  useEffect(() => {
    setFormData(recipe || {});
  }, [recipe]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`https://recipe-book-server-sigma-six.vercel.app/recipes/${recipe._id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Recipe Updated Successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });

    onSave(formData); // send updated data to parent
    onClose(); // close modal
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] p-8 rounded-2xl shadow-2xl"
        style={{
          background: `
        radial-gradient(circle at 20% 80%, rgba(255, 181, 167, 0.8) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(252, 213, 206, 0.8) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(249, 220, 196, 0.6) 0%, transparent 50%),
        radial-gradient(circle at 70% 70%, rgba(254, 200, 154, 0.7) 0%, transparent 50%),
        linear-gradient(135deg, rgba(248, 237, 235, 0.9) 0%, rgba(252, 213, 206, 0.9) 100%)
      `,
        }}
      >
        <button
          className="absolute top-3 right-8 text-4xl text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
          onClick={onClose}
        >
          ×
        </button>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Recipe Title */}
          <div>
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Recipe Title
            </label>
            <input
              type="text"
              name="recipeTitle"
              value={formData.recipeTitle || ""}
              onChange={handleChange}
              className="w-full p-3 border-0 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="Recipe Title"
            />
          </div>

          {/* Recipe Photo URL */}
          <div>
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Recipe Photo URL
            </label>
            <input
              type="text"
              name="photo"
              value={formData.photo || ""}
              onChange={handleChange}
              className="w-full p-3 border-0 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="Photo URL"
            />
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Ingredients
            </label>
            <input
              type="text"
              name="ingredients"
              value={formData.ingredients || ""}
              onChange={handleChange}
              className="w-full p-3 border-0 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="Ingredients Name"
            />
          </div>

          {/* Instructions */}
          <div>
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Instructions
            </label>
            <textarea
              name="instructions"
              value={formData.instructions || ""}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 border-0 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
              placeholder="Instructions"
            />
          </div>

          {/* Bottom Row: Categories, Cuisine Type, Preparation Time */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Categories */}
            <div>
              <label className="block text-base font-semibold text-gray-800 mb-3">
                Categories
              </label>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map(
                  (category) => (
                    <label key={category} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="categories"
                        value={category}
                        checked={
                          formData.categories?.includes(category) || false
                        }
                        onChange={(e) => {
                          const value = e.target.value;
                          const checked = e.target.checked;
                          setFormData((prev) => {
                            let updated = [...(prev.categories || [])];
                            if (checked) {
                              if (!updated.includes(value)) updated.push(value);
                            } else {
                              updated = updated.filter((c) => c !== value);
                            }
                            return { ...prev, categories: updated };
                          });
                        }}
                        className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                      />
                      <span className="text-gray-800 font-medium">
                        {category}
                      </span>
                    </label>
                  )
                )}
              </div>
            </div>

            {/* Cuisine Type */}
            <div>
              <label className="block text-base font-semibold text-gray-800 mb-3">
                Cuisine Type
              </label>
              <select
                name="cuisineType"
                className="w-full p-3 border-0 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50"
                value={formData.cuisineType || ""}
                onChange={handleChange}
              >
                <option value="American">American</option>
                <option value="Italian">Italian</option>
                <option value="Mexican">Mexican</option>
                <option value="Indian">Indian</option>
                <option value="Chinese">Chinese</option>
              </select>
            </div>

            {/* Preparation Time */}
            <div>
              <label className="block text-base font-semibold text-gray-800 mb-3">
                Preparation Time
              </label>
              <input
                type="number"
                name="preparationTime"
                value={formData.preparationTime || ""}
                onChange={handleChange}
                className="w-full p-3 border-0 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm placeholder-gray-500 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="Minutes"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="px-8 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-colors shadow-lg cursor-pointer"
            >
              Update Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
