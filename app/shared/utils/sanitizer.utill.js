const cleanText = (text) => {
  if (typeof text !== 'string') return '';

  return text
    .replace(/[^a-zA-Z0-9\s]/g, ' ') // Replace all non-alphanumeric characters with spaces
    .replace(/([a-z])([A-Z])/g, '$1 $2') // Add space between lower and uppercase letters
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2') // Add space between consecutive uppercase letters followed by lowercase
    .replace(/\s+/g, ' ') // Replace multiple spaces with a single space
    .trim() // Remove leading and trailing whitespace
    .toLowerCase(); // Convert to lowercase (optional, remove if you want to preserve case)
};

module.exports = { cleanText };
