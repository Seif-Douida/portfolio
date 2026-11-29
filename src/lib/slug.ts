// A heading's anchor id: "What the numbers don’t say" → "what-the-numbers-dont-say".
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
