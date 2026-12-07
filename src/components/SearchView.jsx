import React from "react";
import { ChevronLeft, Loader } from "lucide-react";
import { Link } from "react-router-dom";
import RecipeCard from "./RecipeCard";

const SearchView = ({ meals, loading }) => {
  return (
    <>
      <main className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <Link
          to={"/"}
          className="text-yellow-400 hover:text-yellow-300 inline-flex items-center mb-5 sm:mb-6 font-medium transition text-base sm:text-lg group"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 mr-1 transition" />
          Back to Dashboard
        </Link>

        {loading && (
          <div className="text-center p-8 text-gray-300">
            <Loader className="animate-spin inline-block mr-2 text-blue-400" />
            Searching the database...
          </div>
        )}

        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-10">
            {meals.map((meal, index) => (
              <RecipeCard key={meal.idMeal || index} meal={meal} />
            ))}
          </div>
        )}

        {!loading && meals.length === 0 && (
          <div className="text-center p-10 text-gray-400 bg-gray-900/60 rounded-2xl border border-gray-800">
            No recipes found. Try searching another dish or ingredient!
          </div>
        )}
      </main>
    </>
  );
};

export default SearchView;