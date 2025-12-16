function toCamelCase(str) {
  return str
    .toLowerCase()                       // make everything lowercase first
    .split(/[\s_\-]+/)                   // split by spaces, underscores, or hyphens
    .map((word, index) => {
      if (index === 0) return word;      // keep the first word lowercase
      return word.charAt(0).toUpperCase() + word.slice(1); // capitalize subsequent words
    })
    .join('');                           // join them back together
}

// Example usage:
console.log(toCamelCase("hello world"));       // helloWorld
console.log(toCamelCase("convert_to_camel"));  // convertToCamel
console.log(toCamelCase("Make-this-camel"));   // makeThisCamel
