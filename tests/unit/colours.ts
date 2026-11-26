// Finds colour literals: hex colours, and the opening of functional colours such as rgb( or oklch(.
const COLOUR = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/g;

export function findColourLiterals(source: string): string[] {
  return source.match(COLOUR) ?? [];
}
