// Prefix a site path with the deploy base ("/" on vanessaburke.com, "/repo-name" on GitHub Pages).
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
