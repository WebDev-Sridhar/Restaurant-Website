/**
 * Formats a numeric price into Indian Rupee display format
 * @param {number} price
 * @returns {string} e.g. "₹280"
 */
export function formatPrice(price) {
  return `₹${price}`
}

/**
 * Formats price with comma separators for large amounts
 * @param {number} price
 * @returns {string} e.g. "₹1,200"
 */
export function formatPriceFull(price) {
  return `₹${price.toLocaleString('en-IN')}`
}
