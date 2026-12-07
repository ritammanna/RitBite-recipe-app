import React from "react";
import Slider from "react-slick";

import { useFetch } from "./useFetch";

import { Link } from "react-router-dom";

import { Clock, Loader } from "lucide-react";

const TrendingSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
  // console.log("my meal data = ", data?.meals);
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",

    appendDots: () => null,
    customPaging: () => null,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  if (loading)
    return (
      <div className="text-center p-8 text-gray-300">
        <Loader className="animate-spin inline-block mr-2 text-blue-400" />
        Loading {title}...
      </div>
    );
  return (
    <>
      <section className="mt-4 sm:mt-6 mx-auto">
        <h2 className="text-xl sm:text-3xl font-extrabold text-gray-100 mb-4 sm:mb-6 tracking-tight border-l-4 border-yellow-400 pl-3 sm:pl-4 flex items-center">
          <Clock className="w-5 h-5 sm:w-6 sm:h-6 mr-2.5 sm:mr-3 text-blue-500 shrink-0" />
          {title}
        </h2>

        {/* Mobile Compact Horizontal Snap-Scroll Cards */}
        <div className="sm:hidden flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide">
          {meals.map((meal) => (
            <Link
              key={meal.idMeal}
              to={`/recipe/${meal.idMeal}/`}
              className="w-[155px] shrink-0 snap-start bg-gray-900 rounded-xl shadow-lg shadow-black/50 overflow-hidden border border-gray-800 hover:border-blue-500/70 transition"
            >
              <img
                src={meal?.strMealThumb}
                alt={meal?.strMeal || "Recipe"}
                className="w-full h-28 object-cover border-b border-yellow-400/50"
              />
              <div className="p-2.5">
                <p className="text-xs font-semibold text-gray-100 line-clamp-2 leading-snug text-center">
                  {meal?.strMeal}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Tablet & Desktop Slick Slider */}
        <div className="hidden sm:block w-full mx-auto">
          <Slider {...settings}>
            {meals.map((meal) => (
              <div key={meal.idMeal} className="px-3 md:px-4">
                <Link to={`/recipe/${meal.idMeal}/`}>
                <div className="relative bg-gray-900 rounded-xl shadow-xl shadow-black/50 overflow-hidden group transform transition duration-500 cursor-pointer border border-gray-800 hover:shadow-blue-600/50 mb-4">
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-500/80 transition duration-500"></div>

                  <div className="flex flex-col justify-center items-center p-4">
                    <img
                      src={meal?.strMealThumb}
                      alt={meal?.strMeal || "Recipe"}
                      className="h-[120px] w-[120px] object-cover rounded-xl border border-yellow-400 transition duration-500 group-hover:scale-105"
                    />
                    <p className="mt-2 text-sm font-semibold text-gray-200 text-center line-clamp-1">
                      {meal?.strMeal}
                    </p>
                  </div>
                </div>
                </Link>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  );
};

export default TrendingSlider;