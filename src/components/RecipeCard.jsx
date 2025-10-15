import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UtensilsCrossed,
  Globe2,
  Youtube,
  Bookmark,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";

const RecipeCard = ({ recipe }) => {
  const [expanded, setExpanded] = useState(false);

  // Extract ingredients (local + foreign)
  const ingredients = [];
  if (Array.isArray(recipe.ingredients)) {
    recipe.ingredients.forEach((item) => ingredients.push(item));
  } else {
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure ? measure : ""} ${ingredient}`.trim());
      }
    }
  }

  return (
    <>
      {/* CARD */}
      <motion.div
        layout
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
        className="relative bg-gradient-to-br from-black via-gray-900 to-red-950 text-white rounded-3xl overflow-hidden shadow-lg border border-red-700/40 hover:shadow-red-800/40 transition-all duration-500 flex flex-col"
      >
        {/* IMAGE */}
        <div className="relative w-full h-60 overflow-hidden">
          <img
            src={recipe.strMealThumb || recipe.image}
            alt={recipe.strMeal || recipe.name}
            className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute bottom-4 left-5 flex items-center space-x-2 backdrop-blur-sm bg-black/50 px-3 py-1 rounded-full border border-red-600/60">
            <UtensilsCrossed className="text-red-400" size={18} />
            <p className="text-xs text-gray-200 font-medium tracking-wide uppercase">
              {recipe.strCategory || recipe.category} •{" "}
              {recipe.strArea || recipe.origin || "Local"}
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex flex-col justify-between flex-grow p-6">
          <div>
            <h3 className="text-2xl font-bold text-red-500 tracking-wide mb-2">
              {recipe.strMeal || recipe.name}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-2">
              {(recipe.strInstructions || recipe.description || "").slice(
                0,
                100
              )}
              ...
            </p>
          </div>

          <button
            onClick={() => setExpanded(true)}
            className="text-red-400 hover:text-red-300 font-semibold flex items-center space-x-1 transition mt-3"
          >
            <span>View More</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </motion.div>

      {/* EXPANDED MODAL OVERLAY */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex justify-center items-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-2xl w-full bg-gradient-to-br from-black via-gray-900 to-red-950 border border-red-700/50 rounded-3xl shadow-2xl overflow-y-auto max-h-[90vh] p-6 scrollbar-thin scrollbar-thumb-red-700 scrollbar-track-gray-800"
            >
              {/* Close Button */}
              <button
                onClick={() => setExpanded(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-400 transition"
              >
                <X size={22} />
              </button>

              {/* Image */}
              <div className="w-full h-56 overflow-hidden rounded-2xl mb-5">
                <img
                  src={recipe.strMealThumb || recipe.image}
                  alt={recipe.strMeal || recipe.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <h3 className="text-3xl font-bold text-red-500 mb-3">
                {recipe.strMeal || recipe.name}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {recipe.strInstructions || recipe.description}
              </p>

              {/* Ingredients */}
              <div className="mb-5">
                <h4 className="text-lg font-semibold text-red-400 mb-3 border-l-4 border-red-600 pl-3">
                  Ingredients
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 text-gray-300 space-y-1">
                  {ingredients.length > 0 ? (
                    ingredients.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center space-x-2 border-b border-red-900/30 py-1"
                      >
                        <span className="text-red-500">•</span>
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li>No ingredients listed.</li>
                  )}
                </ul>
              </div>

              {/* Extra Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-300 mb-3">
                <div className="flex items-center space-x-2">
                  <Globe2 className="text-red-500" size={16} />
                  <span>
                    Origin:{" "}
                    <span className="text-white">
                      {recipe.strArea || recipe.origin || "Unknown"}
                    </span>
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <Bookmark className="text-red-500" size={16} />
                  <span>
                    Category:{" "}
                    <span className="text-white">
                      {recipe.strCategory || recipe.category || "Food"}
                    </span>
                  </span>
                </div>
              </div>

              {/* Links */}
              <div className="mt-4 flex flex-wrap items-center gap-4">
                {recipe.strYoutube && (
                  <a
                    href={recipe.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition"
                  >
                    <Youtube size={16} />
                    <span>Watch on YouTube</span>
                  </a>
                )}

                {recipe.strSource && (
                  <a
                    href={recipe.strSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition"
                  >
                    <ExternalLink size={16} />
                    <span>View Source</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RecipeCard;
