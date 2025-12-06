import axios from "axios";

export async function safeFetch(url, options = {}) {
  try {
    const result = await axios.get(url, options);
    return { ok: true, data: result.data };
  } catch (err) {
    console.log("[Primary DNS fail]", err.message);

    // fallback manual DNS (Cloudflare)
    try {
      const fallback = await axios.get(url, {
        ...options,
        dnsServer: "1.1.1.1",
      });
      return { ok: true, data: fallback.data };
    } catch (fallbackErr) {
      console.log("[Fallback DNS fail]", fallbackErr.message);
      return { ok: false, error: "Network unavailable or blocked" };
    }
  }
}
