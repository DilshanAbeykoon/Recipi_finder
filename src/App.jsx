import { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import RecipeList from './components/RecipeList';
import RecipeDetails from './components/RecipeDetails';
import ErrorMessage from './components/ErrorMessage';
import recipeService from './services/recipeService';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [fullRecipeDetails, setFullRecipeDetails] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Function to handle search submission
  const handleSearch = async (query, searchType) => {
    setLoading(true);
    setError(null);
    setSearchPerformed(true);
    
    try {
      let results;
      if (searchType === 'name') {
        results = await recipeService.searchByName(query);
      } else {
        results = await recipeService.searchByIngredient(query);
      }
      
      setRecipes(results);
    } catch (err) {
      setError(err.message || 'An error occurred while searching recipes.');
    } finally {
      setLoading(false);
    }
  };

  // Function to view details of a recipe
  const handleViewDetails = async (recipe) => {
    try {
      // If we're coming from ingredient search, we need to fetch full details
      // as the filter.php endpoint only provides partial recipe data
      if (!recipe.strInstructions) {
        setLoading(true);
        const details = await recipeService.getRecipeById(recipe.idMeal);
        setFullRecipeDetails(details);
      } else {
        // If we already have full details from name search
        setFullRecipeDetails(recipe);
      }
      setSelectedRecipe(recipe);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching recipe details.');
    } finally {
      setLoading(false);
    }
  };

  // Function to close recipe details modal
  const handleCloseDetails = () => {
    setSelectedRecipe(null);
    setFullRecipeDetails(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 text-slate-800 flex flex-col">
      <header className="bg-gradient-to-r from-blue-500 to-orange-500 shadow-lg py-6 md:py-8">
        <div className="container relative overflow-hidden">
          {/* Animated food icons in background */}
          <div className="hidden md:block absolute inset-0 opacity-10">
            <div className="animate-pulse-slow absolute top-2 left-1/4 text-2xl">🍜</div>
            <div className="animate-bounce-slow absolute top-5 right-1/4 text-2xl">🍕</div>
            <div className="animate-pulse-slow absolute bottom-2 left-1/3 text-2xl">🥗</div>
            <div className="animate-bounce-slow absolute bottom-5 right-1/3 text-2xl">🍰</div>
          </div>
          
          <div className="relative z-10 animate-fade-in text-center py-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Recipe <span className="text-yellow-100">Finder</span>
            </h1>
            <p className="text-white mt-2 max-w-xl mx-auto px-4">
              Discover delicious meals with just a few ingredients
            </p>
          </div>
        </div>
      </header>

      <main className="flex-grow py-6 sm:py-8 md:py-10">
        <div className="container">
          <div className="max-w-xl mx-auto mb-8">
            <SearchBar onSearch={handleSearch} />
          </div>
          
          {error && (
            <div className="mb-8 max-w-xl mx-auto">
              <ErrorMessage 
                message={error} 
                onRetry={() => setError(null)}
              />
            </div>
          )}
        </div>

        <div className="container">
          {searchPerformed && !loading && !error && recipes.length === 0 && (
            <div className="text-center py-10 animate-fade-in max-w-md mx-auto">
              <div className="inline-block p-5 bg-white rounded-full shadow-md mb-6">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-700">No recipes found</h2>
              <p className="text-gray-500 mt-2">Try different keywords or ingredients</p>
            </div>
          )}
          
          <div className="mt-6">
            <RecipeList 
              recipes={recipes} 
              onViewDetails={handleViewDetails} 
              loading={loading}
            />
          </div>

          {selectedRecipe && fullRecipeDetails && (
            <RecipeDetails 
              recipe={fullRecipeDetails} 
              onClose={handleCloseDetails} 
            />
          )}
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-4 sm:py-6 mt-auto">
        <div className="container text-center">
          <p className="opacity-90 text-sm sm:text-base">&copy; {new Date().getFullYear()} Recipe Finder | Powered by TheMealDB</p>
          <div className="flex justify-center mt-2 sm:mt-3 space-x-4">
            <span className="text-xl sm:text-2xl hover:scale-110 transition-transform cursor-pointer">🍲</span>
            <span className="text-xl sm:text-2xl hover:scale-110 transition-transform cursor-pointer">🍳</span>
            <span className="text-xl sm:text-2xl hover:scale-110 transition-transform cursor-pointer">🍱</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App
