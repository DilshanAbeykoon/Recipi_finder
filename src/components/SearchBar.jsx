import { useState } from 'react';

/**
 * SearchBar component for searching recipes by name or ingredient
 * @param {Object} props
 * @param {Function} props.onSearch - Function to handle search submission
 */
const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('name'); // 'name' or 'ingredient'
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query, searchType);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-lg p-4 sm:p-6">
        <div>
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            <label className={`inline-flex items-center cursor-pointer px-3 py-2 rounded-full transition-all ${
              searchType === 'name' 
                ? 'bg-primary-100 text-primary-800 ring-2 ring-primary-500' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}>
              <input
                type="radio"
                name="searchType"
                value="name"
                checked={searchType === 'name'}
                onChange={() => setSearchType('name')}
                className="sr-only"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
              </svg>
              <span className="text-sm sm:text-base">Recipe Name</span>
            </label>
            <label className={`inline-flex items-center px-3 py-2 rounded-full cursor-pointer transition-all ${
              searchType === 'ingredient' 
                ? 'bg-secondary-100 text-secondary-800 ring-2 ring-secondary-500' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}>
              <input
                type="radio"
                name="searchType"
                value="ingredient"
                checked={searchType === 'ingredient'}
                onChange={() => setSearchType('ingredient')}
                className="form-radio h-0 w-0 opacity-0 absolute"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span>Ingredient</span>
            </label>
          </div>
          <div className="mt-4 sm:mt-5">
            <div className="relative mb-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchType === 'name' 
                  ? "Enter recipe name (e.g., Pasta, Curry)..." 
                  : "Enter ingredient (e.g., Chicken, Tomato)..."
                }
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-lg py-2 sm:py-3 px-4 pl-10 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-all"
                required
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-medium py-2.5 sm:py-3 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 transform hover:scale-[1.02] transition-all shadow-md flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Find Recipes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
