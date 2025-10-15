import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";
import { localRecipes } from "./data/localRecipes";
import { motion } from "framer-motion";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
      );
      const data = await res.json();
      const globalRecipes = data.meals || [];

      const localMatches = localRecipes.filter((r) =>
        r.strMeal.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setRecipes([...localMatches, ...globalRecipes]);
    } catch (err) {
      console.error("Error fetching recipes:", err);
    } finally {
      setTimeout(() => setLoading(false), 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-red-950 text-white font-sans">
      {/* HEADER */}
      <header className="py-10 text-center border-b border-red-700 bg-black/60 backdrop-blur-sm shadow-lg">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center space-y-3"
        >
          {/* LOGO */}
          <div className="flex items-center space-x-3">
            {/* SVG Logo */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8c-1.1 0-2 .9-2 2v6h4v-6c0-1.1-.9-2-2-2z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 20h12M4 4h16M8 4v4M16 4v4"
              />
            </svg>
            <h1 className="text-4xl font-bold tracking-wide text-red-500">
              HumbleDish
            </h1>
          </div>

          <p className="text-gray-300 text-sm max-w-md">
            Discover <span className="text-red-400 font-medium">local</span> and{" "}
            <span className="text-red-400 font-medium">global</span> flavors —
            crafted with simplicity and heart 🍽️
          </p>
        </motion.div>
      </header>

      {/* SEARCH BAR */}
      <div className="py-8">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={searchRecipes}
        />
      </div>

      {/* RECIPE GRID */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 pb-16 max-w-7xl mx-auto"
      >
        {loading ? (
          <div className="col-span-full flex justify-center mt-20">
            <motion.div
              className="w-20 h-20 border-4 border-red-600 border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            />
          </div>
        ) : recipes.length > 0 ? (
          recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center text-gray-400 mt-10"
          >
            🔍 Try searching for{" "}
            <span className="text-red-400 font-semibold">"jollof"</span>,{" "}
            <span className="text-red-400 font-semibold">"egusi"</span>, or{" "}
            <span className="text-red-400 font-semibold">"chicken"</span> to get
            started!
          </motion.p>
        )}
      </motion.div>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 border-t border-red-800 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-red-500 font-semibold">HumbleDish</span> | Built
        by{" "}
        <span className="text-red-400 font-semibold hover:text-red-300 transition">
          Humble Tech
        </span>{" "}
        Company 💻
      </footer>
    </div>
  );
};

export default App;
