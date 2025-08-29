import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Service for interacting with TheMealDB API
 */
export const recipeService = {
  /**
   * Search recipes by name
   * @param {string} name - The recipe name to search for
   * @returns {Promise} Promise with recipe data
   */
  searchByName: async (name) => {
    try {
      const response = await axios.get(`${BASE_URL}/search.php`, {
        params: { s: name }
      });
      return response.data.meals || [];
    } catch (error) {
      console.error('Error searching recipes by name:', error);
      throw new Error('Failed to search recipes. Please try again.');
    }
  },

  /**
   * Search recipes by ingredient
   * @param {string} ingredient - The ingredient to search for
   * @returns {Promise} Promise with recipe data
   */
  searchByIngredient: async (ingredient) => {
    try {
      const response = await axios.get(`${BASE_URL}/filter.php`, {
        params: { i: ingredient }
      });
      return response.data.meals || [];
    } catch (error) {
      console.error('Error searching recipes by ingredient:', error);
      throw new Error('Failed to search recipes. Please try again.');
    }
  },

  /**
   * Get recipe details by ID
   * @param {string} id - The recipe ID
   * @returns {Promise} Promise with detailed recipe data
   */
  getRecipeById: async (id) => {
    try {
      const response = await axios.get(`${BASE_URL}/lookup.php`, {
        params: { i: id }
      });
      return response.data.meals ? response.data.meals[0] : null;
    } catch (error) {
      console.error('Error getting recipe details:', error);
      throw new Error('Failed to get recipe details. Please try again.');
    }
  }
};

export default recipeService;
