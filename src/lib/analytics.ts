// Leaves Seif's own visits out of Vercel Analytics. Opening any page once with ?analytics=off
// marks this browser (localStorage 'va-disable'); ?analytics=on clears the mark. The switch is
// read from the page's own address: the analytics script strips the query from the event's URL
// before this runs. Blocked storage never stops a visit being counted.
type Storage = Pick<globalThis.Storage, 'getItem' | 'setItem' | 'removeItem'>;
const KEY = 'va-disable';

export function dropOwnVisits<E extends { url: string }>(
  event: E,
  storage: Storage,
  pageUrl: string = event.url,
): E | null {
  try {
    const switchTo = new URL(pageUrl).searchParams.get('analytics');
    if (switchTo === 'off') storage.setItem(KEY, '1');
    if (switchTo === 'on') storage.removeItem(KEY);
    return storage.getItem(KEY) ? null : event;
  } catch {
    return event;
  }
}
