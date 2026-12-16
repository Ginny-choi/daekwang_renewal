const baseUrl = import.meta.env?.BASE_URL || process.env.VITE_BASE_PATH || '/';

export function assetUrl(path) {
  return `${baseUrl}${String(path).replace(/^\/+/, '')}`;
}
