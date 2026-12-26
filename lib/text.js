// Removes [links](/path) and **bold** marks, for text that search engines read.
export const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
