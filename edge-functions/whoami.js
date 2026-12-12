// Returns the visitor's own IP and approximate location (from Netlify's edge geo data).
// Nothing is stored or logged by this function.
export default async (request, context) => {
  const g = context.geo || {};
  const body = {
    ip: context.ip || null,
    city: g.city || null,
    region: (g.subdivision && (g.subdivision.code || g.subdivision.name)) || null,
    country: (g.country && g.country.code) || null,
    lat: typeof g.latitude === "number" ? g.latitude : null,
    lon: typeof g.longitude === "number" ? g.longitude : null,
    org: null
  };
  return new Response(JSON.stringify(body), {
    headers: { "content-type": "application/json", "cache-control": "no-store" }
  });
};

export const config = { path: "/api/whoami" };
