/**
 * RecipeCard component displays a recipe card with image, name, and view details button
 * @param {Object} props
 * @param {Object} props.recipe - The recipe data
 * @param {Function} props.onViewDetails - Function to handle when view details is clicked
 */
const RecipeCard = ({ recipe, onViewDetails }) => {
  return (
    <div className="recipe-card bg-white rounded-xl shadow-card overflow-hidden transition-all hover:shadow-card-hover h-full flex flex-col">
      <div className="relative group">
        <img
          className="w-full h-40 sm:h-48 object-cover object-center transition-all duration-500 group-hover:scale-105"
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
          <span className="text-white font-medium text-sm">View details</span>
        </div>
      </div>
      <div className="p-3 sm:p-4 flex-grow flex flex-col">
        <h3 className="text-base sm:text-lg font-semibold mb-3 text-gray-800 line-clamp-2">{recipe.strMeal}</h3>
        <button
          onClick={() => onViewDetails(recipe)}
          className="w-full mt-auto flex items-center justify-center bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white py-2 sm:py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 text-sm sm:text-base"
        >
          <span>View Recipe</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
