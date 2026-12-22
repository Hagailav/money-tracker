// Same-origin by default (proxied to the Express server by Vite); override with VITE_API_URL.
export const API_BASE_URL = `${import.meta.env.VITE_API_URL ?? ''}/api`;
