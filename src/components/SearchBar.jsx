import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const SearchBar = ({ searchTerm, setSearchTerm, onSearch }) => {
  const [loading, setLoading] = useState(false);

  const handleSearchClick = async () => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    await onSearch();
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="relative flex flex-col items-center my-10 space-y-6">
      {/* Glassmorphic Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center bg-black/20 backdrop-blur-md border border-red-700/40 shadow-xl rounded-2xl overflow-hidden w-[90%] max-w-md"
      >
        {/* Input */}
        <input
          type="text"
          placeholder="Search for local or international dishes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow bg-transparent text-gray-100 placeholder-gray-400 px-5 py-3 focus:outline-none text-sm sm:text-base"
        />

        {/* Search Button */}
        <button
          onClick={handleSearchClick}
          disabled={loading}
          className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-300 ${
            loading
              ? "bg-gray-500 cursor-not-allowed text-gray-200"
              : "bg-gradient-to-r from-red-700 to-red-500 hover:from-red-600 hover:to-black text-white shadow-lg hover:shadow-red-700/40"
          }`}
        >
          <Search size={18} />
          {loading ? "Searching..." : "Search"}
        </button>
      </motion.div>

      {/* Loader Overlay */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center z-50"
        >
          {/* Elegant Spinner */}
          <motion.div
            className="relative w-20 h-20"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          >
            <div className="absolute inset-0 rounded-full border-t-4 border-red-600 border-r-4 border-transparent"></div>
            <div className="absolute inset-2 rounded-full border-t-4 border-gray-700 border-r-4 border-transparent opacity-70"></div>
          </motion.div>

          {/* Loading Text */}
          <motion.p
            className="mt-8 text-red-500 font-semibold tracking-wide text-lg"
            animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            Finding delicious dishes...
          </motion.p>
        </motion.div>
      )}
    </div>
  );
};

export default SearchBar;
