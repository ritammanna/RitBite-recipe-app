import React from "react";

import { Globe} from "lucide-react";

import { Link } from "react-router-dom";

const Cuisine = ({ filterByArea }) => {
  const featuredAreas = [
    "American",
    "British",
    "Canadian",
    "Chinese",
    "Indian",
    "Italian",
    "Mexican",
    "Russian",
    "Thai",
  ];

  return (
    <>
      <div className="hidden sm:block bg-gray-900/80 border-b border-y-gray-800 shadow-inner shadow-black/20">
        <div className="max-w-8xl mx-auto px-3 sm:px-4 lg:px-8 overflow-x-auto scrollbar-hide">
          <div className="flex space-x-2.5 sm:space-x-4 py-2.5 sm:py-3 items-center">
            <div className="flex items-center text-sm sm:text-lg font-bold text-yellow-400 pr-2 sm:pr-3 whitespace-nowrap shrink-0">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
              Global Cuisines:
            </div>
            {featuredAreas.map((area) => (
              <Link
              to={`search/${area}`}
              onClick={()=>filterByArea(area)}
                key={area}
                className="cursor-pointer text-gray-200 text-xs sm:text-sm whitespace-nowrap font-medium hover:text-white transition duration-200 py-1 sm:py-1.5 px-3 sm:px-4 rounded-full bg-gray-800 border border-gray-700 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-800/50 transform hover:scale-[1.05] shrink-0"
              >
                {area}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Cuisine;