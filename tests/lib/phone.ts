// Check 1: anything that looks like a phone number. An optional "+", then digits with
// at most two spaces, dots, dashes or brackets between each pair. Newlines don't join
// numbers, so separate lines of text never merge into one match.
const candidate = /\+?\(?\d(?:[  .\-()]{0,2}\d)+/g;

export function findPhoneNumbers(text: string): string[] {
  return (text.match(candidate) ?? []).filter((m) => m.replace(/\D/g, '').length >= 9);
}
