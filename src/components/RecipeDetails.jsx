/**
 * RecipeDetails component displays full recipe information in a modal
 * @param {Object} props
 * @param {Object} props.recipe - The recipe data
 * @param {Function} props.onClose - Function to handle closing the modal
 */
const RecipeDetails = ({ recipe, onClose }) => {
  if (!recipe) return null;

  // Extract ingredients and measurements
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient, measure: measure || '' });
    }
  }

  // Format YouTube URL for embedding if available
  const getYoutubeEmbedUrl = (youtubeUrl) => {
    if (!youtubeUrl) return null;
    
    const videoId = youtubeUrl.split('v=')[1]?.split('&')[0];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  };
  
  const youtubeEmbedUrl = getYoutubeEmbedUrl(recipe.strYoutube);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-start sm:items-center p-2 sm:p-4 z-50 overflow-y-auto backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-slide-up my-4 sm:my-8">
        {/* Header with image */}
        <div className="relative">
          <div className="h-40 sm:h-48 md:h-64 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent"></div>
            <img 
              src={recipe.strMealThumb} 
              alt={recipe.strMeal} 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-0 left-0 right-0 p-3 sm:p-4 md:p-6 flex justify-between items-start">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white drop-shadow-md pr-10">{recipe.strMeal}</h2>
              <button 
                onClick={onClose} 
                className="rounded-full bg-white/20 p-1.5 sm:p-2 text-white hover:bg-white hover:text-gray-800 backdrop-blur-sm transition-all duration-300"
                aria-label="Close"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-3 sm:p-4 md:p-6">
          {/* Tags and Category */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
            <span className="px-2 py-1 bg-primary-100 text-primary-800 rounded-full text-xs sm:text-sm font-medium">
              {recipe.strCategory}
            </span>
            {recipe.strArea && (
              <span className="px-2 py-1 bg-secondary-100 text-secondary-800 rounded-full text-xs sm:text-sm font-medium">
                {recipe.strArea}
              </span>
            )}
            {recipe.strTags && recipe.strTags.split(',').map((tag, index) => (
              <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                #{tag.trim()}
              </span>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
            {/* Ingredients */}
            <div className="bg-blue-50 p-3 sm:p-5 rounded-xl">
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-4 flex items-center text-primary-800">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 mr-1 sm:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                Ingredients
              </h3>
              <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base">
                {ingredients.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary-500 mt-2 mr-1.5 sm:mr-2"></span>
                    <span className="font-medium mr-1 sm:mr-2">{item.measure}</span> {item.ingredient}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Video Tutorial or Image */}
            <div>
              {youtubeEmbedUrl ? (
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center text-primary-800">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Video Tutorial
                  </h3>
                  <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg shadow-lg">
                    <iframe 
                      className="absolute top-0 left-0 w-full h-full" 
                      src={youtubeEmbedUrl}
                      title={`${recipe.strMeal} video tutorial`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center text-primary-800">Preparation</h3>
                  <img 
                    src={recipe.strMealThumb} 
                    alt={recipe.strMeal} 
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              )}
            </div>
          </div>
          
          {/* Instructions */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center text-primary-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Instructions
            </h3>
            <div className="bg-gray-50 p-5 rounded-xl">
              {recipe.strInstructions.split('\r\n').map((instruction, index) => (
                instruction ? (
                  <div key={index} className="mb-3 flex">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-800 font-medium text-sm mr-3 mt-0.5 flex-shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-gray-700">{instruction}</p>
                  </div>
                ) : null
              ))}
            </div>
          </div>
          
          {/* Source */}
          {recipe.strSource && (
            <div className="mb-6">
              <a 
                href={recipe.strSource} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center px-4 py-2 border border-primary-300 text-primary-700 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View Original Recipe
              </a>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="border-t p-4 flex justify-end">
          <button 
            onClick={onClose} 
            className="px-6 py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-700 transition-all shadow-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
