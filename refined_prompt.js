function toCamelCase(input) {
  // Handle null, undefined, or empty string
  if (input === null || input === undefined) {
    return "";
  }

  // Ensure input is a string
  if (typeof input !== "string") {
    throw new Error("Invalid input: expected a string");
  }

  // Trim whitespace and check for empty string
  input = input.trim();
  if (input.length === 0) {
    return "";
  }

  // Normalize to lowercase and split by spaces, underscores, or hyphens
  const words = input
    .toLowerCase()
    .split(/[\s_\-]+/)
    .filter(Boolean); // remove empty entries

  // Build camelCase string
  return words
    .map((word, index) => {
      if (index === 0) return word; // first word stays lowercase
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join("");
}

// ✅ Examples:
console.log(toCamelCase("first name"));     // firstName
console.log(toCamelCase("user_id"));        // userId
console.log(toCamelCase("SCREEN_NAME"));    // screenName
console.log(toCamelCase("mobile-number"));  // mobileNumber
console.log(toCamelCase("  mixed   CASE_input ")); // mixedCaseInput
console.log(toCamelCase(""));               // ""
console.log(toCamelCase(null));             // ""
try {
  console.log(toCamelCase(123));            // throws Error
} catch (e) {
  console.error(e.message);                 // Invalid input: expected a string
}
