// Cloudflare Worker for the Weather Intelligence Center.
// - Serves the app (everything in /public) as static files.
// - /nws/... passes requests on to api.weather.gov, because NWS refuses browser requests
//   that come straight from a workers.dev page. Only GET requests to api.weather.gov are passed on.

const NWS = 'https://api.weather.gov';
const UA = '(Weather Intelligence Center, personal weather app)';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/nws/')) {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: cors() });
      }
      if (request.method !== 'GET') {
        return new Response('Only GET is allowed', { status: 405, headers: tag(cors()) });
      }
      const target = NWS + url.pathname.slice(4) + url.search;
      try {
        const upstream = await fetch(target, {
          headers: {
            'User-Agent': UA,
            Accept: request.headers.get('Accept') || 'application/geo+json',
          },
          cf: { cacheTtl: 30, cacheEverything: true },
        });
        const headers = new Headers();
        for (const name of ['content-type', 'cache-control', 'expires', 'last-modified', 'etag']) {
          const v = upstream.headers.get(name);
          if (v) headers.set(name, v);
        }
        return new Response(upstream.body, { status: upstream.status, headers: tag(cors(headers)) });
      } catch (err) {
        return new Response(JSON.stringify({ error: 'NWS unreachable', detail: String(err) }), {
          status: 502,
          headers: tag(cors(new Headers({ 'content-type': 'application/json' }))),
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};

function cors(h = new Headers()) {
  h.set('Access-Control-Allow-Origin', '*');
  h.set('Access-Control-Allow-Headers', 'Accept');
  return h;
}
function tag(h) {
  h.set('X-Proxied-By', 'weather-center');
  h.set('Access-Control-Expose-Headers', 'X-Proxied-By');
  return h;
}
