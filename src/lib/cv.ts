import { existsSync } from 'node:fs';
import { join } from 'node:path';

// The CV PDF (the version without the phone number). Every CV link appears only once it exists.
export const CV_PATH = '/Seif-Eddine-Douida-CV.pdf';

export function hasCv(): boolean {
  return existsSync(join(process.cwd(), 'public', CV_PATH));
}
