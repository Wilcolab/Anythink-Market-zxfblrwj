/**
 * Converts a given string to kebab-case format.
 *
 * Handles:
 * - Spaces, underscores, hyphens, or mixed delimiters.
 * - Uppercase inputs (normalizes to lowercase).
 * - Empty strings, null, or undefined (returns empty string).
 * - Non-string inputs (throws descriptive error).
 *
 * @param {string} input - The string to convert.
 * @returns {string} - The kebab-case formatted string.
 * @throws {Error} - If input is not a string.
 */
function toKebabCase(input) {
  // Step 3: Error handling and edge cases
  if (input === null || input === undefined) {
    return "";
  }
  if (typeof input !== "string") {
    throw new Error("Invalid input: expected a string");
  }

  input = input.trim();
  if (input.length === 0) {
    return "";
  }

  // Step 2: Normalize and handle delimiters
  const words = input
    .toLowerCase()
    .split(/[\s_\-]+/)   // split by spaces, underscores, hyphens
    .filter(Boolean);    // remove empty entries

  // Step 1: Join with hyphens
  return words.join("-");
}

// Step 4: Test cases
console.log(toKebabCase("first name"));        // first-name
console.log(toKebabCase("Mobile Number"));     // mobile-number
console.log(toKebabCase("user_id"));           // user-id
console.log(toKebabCase("SCREEN_NAME"));       // screen-name
console.log(toKebabCase("mobile-number"));     // mobile-number
console.log(toKebabCase("  mixed   CASE_input ")); // mixed-case-input
console.log(toKebabCase(""));                  // ""
console.log(toKebabCase(null));                // ""
try {
  console.log(toKebabCase(123));               // throws Error
} catch (e) {
  console.error(e.message);                    // Invalid input: expected a string
}
