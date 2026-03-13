export default function normalizeString(input: string): string {
  // remove wrapping single or double quotes
  if ((input.startsWith('"') && input.endsWith('"')) ||
      (input.startsWith("'") && input.endsWith("'"))) {
    input = input.slice(1, -1);
  }
  // unescape \" and \'
  return input.replace(/\\"/g, '"').replace(/\\'/g, "'");
}