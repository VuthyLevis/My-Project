/**
 * Product Filter Utilities
 * Reusable filter functions for product components across the application
 */

/**
 * Filter products by category
 * @param {Array} products - Array of product objects
 * @param {string} category - Category to filter by (e.g., "mouse", "keyboard")
 * @returns {Array} Filtered products array
 */
export const filterProducts = (products, category) => {
  if (!category || category === "all") {
    return products;
  }
  return products.filter((product) => product.category === category);
};

/**
 * Filter products by price range
 * @param {Array} products - Array of product objects with price property
 * @param {number} minPrice - Minimum price (inclusive)
 * @param {number} maxPrice - Maximum price (inclusive)
 * @returns {Array} Filtered products array
 */
export const filterByPriceRange = (products, minPrice, maxPrice) => {
  return products.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice
  );
};

/**
 * Filter products by search query
 * @param {Array} products - Array of product objects
 * @param {string} query - Search query string
 * @returns {Array} Filtered products matching the query
 */
export const filterBySearch = (products, query) => {
  if (!query) return products;
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (product) =>
      product.name?.toLowerCase().includes(lowerQuery) ||
      product.description?.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Combine multiple filters
 * @param {Array} products - Array of product objects
 * @param {Object} filters - Object containing filter criteria
 * @returns {Array} Filtered products array
 * @example
 * const filters = {
 *   category: "mouse",
 *   minPrice: 10,
 *   maxPrice: 100,
 *   search: "wireless"
 * };
 * const results = combineFilters(products, filters);
 */
export const combineFilters = (products, filters) => {
  let filtered = [...products];

  if (filters.category && filters.category !== "all") {
    filtered = filterProducts(filtered, filters.category);
  }

  if (filters.minPrice || filters.maxPrice) {
    const minPrice = filters.minPrice || 0;
    const maxPrice = filters.maxPrice || Infinity;
    filtered = filterByPriceRange(filtered, minPrice, maxPrice);
  }

  if (filters.search) {
    filtered = filterBySearch(filtered, filters.search);
  }

  return filtered;
};

/**
 * Sort products by different criteria
 * @param {Array} products - Array of product objects
 * @param {string} sortBy - Sort criteria ("price-asc", "price-desc", "name")
 * @returns {Array} Sorted products array
 */
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];

  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name":
      return sorted.sort((a, b) => a.name?.localeCompare(b.name));
    default:
      return sorted;
  }
};
