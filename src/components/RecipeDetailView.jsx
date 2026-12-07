import React from "react";
import { useParams, Link } from "react-router-dom";
import { useFetch, API_URL } from "./useFetch";
import { Loader } from "lucide-react";

import { ChevronLeft, Utensils, BookOpen } from "lucide-react";

const RecipeDetailView = () => {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`${API_URL}lookup.php?i=${id}`);
  const meal = data?.meals?.[0];

  console.log(meal);

  if (loading || !meal)
    return (
      <div className="text-center p-8 text-gray-300">
        <Loader className="animate-spin inline-block mr-2 text-blue-400" />
        Preparing your recipe card...
      </div>
    );

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    // console.log(i)
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure ? measure.trim() : "",
      });
    }
  }

  const instructions = meal.strInstructions
    ? meal.strInstructions
        .split(".")
        .map((step) => step.trim())
        .filter((step) => step.length > 0)
    : [];

  return (
    <>
      <main className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <Link
          to={"/"}
          className="text-yellow-400 hover:text-yellow-300 inline-flex items-center mb-4 sm:mb-6 font-medium transition text-base sm:text-lg group"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 mr-1 transition" />
          Back to Dashboard
        </Link>

        <div className="bg-gray-900 p-4 sm:p-6 md:p-12 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/70 border border-gray-800">
          <div className="lg:flex lg:space-x-12">
            <div className="lg:w-1/2 mb-6 lg:mb-0">
              <h1 className="text-2xl sm:text-4xl font-black text-gray-100 mb-4 sm:mb-6 leading-tight">
                {meal?.strMeal}
              </h1>

              <img
                src={meal.strMealThumb}
                alt={meal?.strMeal || "Recipe"}
                className="w-full max-w-[400px] aspect-square rounded-xl shadow-2xl shadow-black/50 object-cover border-4 border-gray-800 ring-2 ring-blue-500/50 mx-auto lg:mx-0"
              />
            </div>

            <div className="lg:w-1/2 bg-gray-800 rounded-xl shadow-inner shadow-black/30 border border-gray-700 p-4 sm:p-6">
              <h2 className="text-xl sm:text-3xl font-bold text-yellow-400 mb-4 sm:mb-6 flex items-center border-b border-gray-700 pb-3">
                <Utensils className="w-5 h-5 sm:w-7 sm:h-7 mr-2.5 sm:mr-3 text-blue-500 shrink-0" />
                Key Ingredients
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 sm:gap-y-4 list-none p-0">
                {ingredients.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start text-gray-300 text-sm sm:text-base"
                  >
                    <span className="text-blue-400 font-extrabold text-lg mr-2 shrink-0 leading-snug">
                      {"›"}
                    </span>
                    <span>
                      <span className="font-semibold text-white mr-1">
                        {item.measure}
                      </span>
                      {item.ingredient}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 sm:mt-8 pt-4 border-t border-gray-700">
                <div className="flex flex-wrap gap-2.5">
                  <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full font-semibold text-xs sm:text-sm shadow-md">
                    {meal.strCategory}
                  </span>

                  <span className="bg-green-600 text-white px-4 py-1.5 rounded-full font-semibold text-xs sm:text-sm shadow-md">
                    {meal.strArea}
                  </span>
                </div>
              </div>
            </div>
          </div>
       

        {/* instructions */}
        <div className="mt-8 sm:mt-14 pt-6 sm:pt-8 border-t border-gray-800">
          <h2 className="text-xl sm:text-3xl font-bold text-gray-100 mb-5 sm:mb-8 flex items-center">
            <BookOpen className="w-5 h-5 sm:w-7 sm:h-7 mr-2.5 sm:mr-3 text-blue-500 shrink-0" /> Detailed
            Preparation Steps
          </h2>
          <ol className="space-y-4 sm:space-y-6 list-none text-gray-300">
            {instructions.map((step, index) => (
              <li
                key={index}
                className="text-sm sm:text-lg leading-relaxed bg-gray-800 p-4 sm:p-5 rounded-xl border-l-4 border-blue-500 shadow-lg transition duration-300 hover:bg-gray-700/50"
              >
                <span className="font-extrabold text-yellow-400 mr-2.5 sm:mr-3 text-base sm:text-xl">
                  {index + 1}.
                </span>
                {step.trim()}
              </li>
            ))}
          </ol>
        </div>
         </div>
      </main>
    </>
  );
};

export default RecipeDetailView;