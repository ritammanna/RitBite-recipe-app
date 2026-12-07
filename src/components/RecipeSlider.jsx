import React from "react";
import Slider from "react-slick";

import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";

import { Clock, Loader } from "lucide-react";

const RecipeSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
  console.log("my meal data = ", data?.meals);
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2200,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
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
      <section className="mt-2 mb-8 sm:mb-10 mx-auto">
        <h2 className="text-xl sm:text-3xl font-extrabold text-gray-100 mb-4 sm:mb-6 tracking-tight border-l-4 border-yellow-400 pl-3 sm:pl-4 flex items-center">
          <Clock className="w-5 h-5 sm:w-6 sm:h-6 mr-2.5 sm:mr-3 text-blue-500 shrink-0" />
          {title}
        </h2>

        {/* Mobile Horizontal Snap-Scroll Cards */}
        <div className="sm:hidden flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide">
          {meals.map((meal) => (
            <div key={meal.idMeal} className="w-[74vw] max-w-[270px] shrink-0 snap-center">
              <RecipeCard meal={meal} />
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Slick Slider */}
        <div className="hidden sm:block w-[92%] mx-auto px-2">
          <Slider {...settings}>
            {meals.map((meal) => (
              <div key={meal.idMeal} className="px-4 md:px-6">
                <RecipeCard meal={meal} />
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  );
};

export default RecipeSlider;