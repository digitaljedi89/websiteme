// Serves CelesTrak's "visual" satellite list (the ~150 brightest objects) to the page.
// Cached on Netlify's CDN for 2 hours so CelesTrak is asked at most every couple of hours,
// in line with their fair-use policy. Nothing about the visitor is stored.
const SRC = "https://celestrak.org/NORAD/elements/gp.php?GROUP=visual&FORMAT=tle";

export default async () => {
  try {
    const r = await fetch(SRC, { headers: { "User-Agent": "mukul.ca satellite pass finder" } });
    if (!r.ok) throw new Error("upstream " + r.status);
    const text = await r.text();
    if (!/^1 /m.test(text)) throw new Error("unexpected response");
    return new Response(text, {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=1800",
        "netlify-cdn-cache-control": "public, s-maxage=7200, stale-while-revalidate=7200, durable"
      }
    });
  } catch (e) {
    return new Response("satellite data unavailable", { status: 502, headers: { "cache-control": "no-store" } });
  }
};

export const config = { path: "/api/sats", cache: "manual" };
