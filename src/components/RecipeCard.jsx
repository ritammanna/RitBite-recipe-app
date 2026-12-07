import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = ({ meal }) => {
  // console.log("my meal = ",meal)
  return (
    <Link to={`/recipe/${meal.idMeal}`} className="block w-full">
    <div
      className="relative bg-gray-900 rounded-xl shadow-xl shadow-black/50 overflow-hidden group transform transition duration-500 cursor-pointer border border-gray-800 hover:shadow-blue-600/50"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-500/80 transition duration-500"></div>

      <div className="flex justify-center items-center p-3 sm:p-5">
        <img
          src={meal?.strMealThumb}
          alt={meal?.strMeal || "Recipe"}
          className="w-full max-w-[240px] aspect-square object-cover rounded-xl border border-yellow-400 transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="px-3 pb-4 pt-1 text-center">
        <h3 className="text-base sm:text-xl font-bold text-gray-100 group-hover:text-blue-400 transition duration-300 line-clamp-2">
          {meal.strMeal=== "Beef Mandi" ? "Mutton Handi" : meal.strMeal}
        </h3>
      </div>
    </div>
    </Link>
  );
};

export default RecipeCard;