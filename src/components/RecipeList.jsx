import RecipeCard from './RecipeCard';

/**
 * RecipeList component displays a grid of recipe cards
 * @param {Object} props
 * @param {Array} props.recipes - Array of recipe data objects
 * @param {Function} props.onViewDetails - Function to handle when view details is clicked
 * @param {Boolean} props.loading - Indicates if recipes are being loaded
 */
const RecipeList = ({ recipes, onViewDetails, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-60">
        <div className="relative w-24 h-24">
          <div className="animate-ping absolute inset-0 rounded-full bg-primary-400 opacity-75"></div>
          <div className="relative rounded-full h-16 w-16 bg-primary-500 flex items-center justify-center">
            <svg className="w-8 h-8 text-white animate-pulse" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        </div>
        <p className="mt-4 text-primary-700 font-medium animate-pulse">Finding delicious recipes...</p>
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return null; // We'll handle this in the App component
  }

  return (
    <div className="w-full mx-auto">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center">
        <span className="inline-block border-b-4 border-primary-400 pb-1">Found Recipes</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
        {recipes.map((recipe) => (
          <RecipeCard 
            key={recipe.idMeal} 
            recipe={recipe} 
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
};

export default RecipeList;
