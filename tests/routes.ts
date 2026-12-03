// Every check runs on every route here. A task that adds a page appends it.
export const routes: string[] = ['/', '/projects/patchpulse', '/projects/elden-path'];

// Check 9 widths: phone, tablet, small laptop, desktop.
export const widths = [390, 768, 1024, 1280];

// A file-safe name for a route, for screenshots: '/' → 'home', '/projects/patchpulse' → 'projects-patchpulse'.
export const routeName = (route: string) => route.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
