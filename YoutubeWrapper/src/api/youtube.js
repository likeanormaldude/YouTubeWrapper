import { safeFetch } from "../network/safeFetch";

export async function searchYouTube(query) {
  const endpoint = `https://api.invidious.io/search?q=${encodeURIComponent(query)}&type=video`;
  return safeFetch(endpoint);
}
