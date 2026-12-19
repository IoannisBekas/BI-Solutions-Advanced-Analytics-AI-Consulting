export const normalizeSearch = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();

const separator = new RegExp("[^\\p{L}\\p{N}]+", "u");

export function searchTerms(value: string) {
  return normalizeSearch(value)
    .replace(/ς/g, "σ")
    .replace(/ß/g, "ss")
    .replace(/power\s*bi\b/g, "power bi")
    .split(separator)
    .filter(Boolean);
}

export function matchesSearch(words: string[], terms: string[]) {
  // Avoid matching BI in “mobile” or AI in “explain”.
  return terms.every((term) => words.some((word) =>
    term.length <= 2 ? word === term : word.includes(term),
  ));
}
