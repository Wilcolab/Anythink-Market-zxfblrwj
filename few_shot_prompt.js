function toCamelCase(str) {
  return str
    .toLowerCase()                       // normalize everything to lowercase
    .split(/[\s_\-]+/)                   // split by spaces, underscores, or hyphens
    .map((word, index) => {
      if (index === 0) return word;      // keep the first word lowercase
      return word.charAt(0).toUpperCase() + word.slice(1); // capitalize subsequent words
    })
    .join('');                           // join back together
}

// Examples:
console.log(toCamelCase("first name"));     // firstName
console.log(toCamelCase("user_id"));        // userId
console.log(toCamelCase("SCREEN_NAME"));    // screenName
console.log(toCamelCase("mobile-number"));  // mobileNumber
