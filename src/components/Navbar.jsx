import React, { useState } from "react";

import { Search, Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ handleSearch }) => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();

    if (input.trim()) {
      handleSearch(input.trim());
      navigate(`search/${input}`);
      setInput("");
    }
  };
  return (
    <>
      <nav className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-blue-900/50">
        <div className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-0">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5 sm:gap-4 sm:h-16">
            <div className="flex items-center justify-between">
              <Link
                to={"/"}
                className="flex items-center text-xl sm:text-2xl font-black text-white hover:text-blue-400 transition duration-300 tracking-widest"
              >
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 mr-2 text-yellow-400 fill-yellow-400/20" />
                <span className="text-blue-400">Rit</span>Bite
              </Link>
            </div>

            <form
              onSubmit={searchHandler}
              className="w-full sm:flex-1 sm:max-w-lg sm:mx-4 flex"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search dishes, ingredients, or cuisine..."
                className="w-full px-4 sm:px-5 py-2 text-base sm:text-sm border border-gray-700 bg-gray-900 text-gray-50 rounded-l-full focus:outline-none focus:ring-2 sm:focus:ring-4 focus:ring-blue-600/50 transition placeholder-gray-500 shadow-inner shadow-black/50"
              />
              <button
                type="submit"
                aria-label="Search recipes"
                className="bg-linear-to-r from-blue-600 to-cyan-500 text-white px-4 sm:p-2.5 rounded-r-full hover:from-blue-700 hover:to-cyan-600 transition duration-300 shadow-lg shadow-blue-800/50 hover:shadow-xl hover:shadow-blue-800/90 flex items-center justify-center shrink-0"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;