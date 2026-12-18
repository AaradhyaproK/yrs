interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const DUPLICATE_TOOL_REDIRECTS: Record<string, string> = {
  '/tools/days-alive': '/days-alive/',
  '/tools/days-alive/': '/days-alive/',
  '/es/tools/days-alive': '/es/dias-de-vida/',
  '/es/tools/days-alive/': '/es/dias-de-vida/',
  '/pt/tools/days-alive': '/pt/dias-de-vida/',
  '/pt/tools/days-alive/': '/pt/dias-de-vida/',
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const isHttp = url.protocol === 'http:';
    const isWww = url.hostname === 'www.yearsdays.com';
    const isApex = url.hostname === 'yearsdays.com' || isWww;

    // 1. Explicit single-hop 301 redirect for http://, www.yearsdays.com, duplicate tools, and missing trailing slashes
    if (isApex) {
      let targetPath = url.pathname;
      let needsRedirect = isHttp || isWww;

      if (DUPLICATE_TOOL_REDIRECTS[targetPath]) {
        targetPath = DUPLICATE_TOOL_REDIRECTS[targetPath];
        needsRedirect = true;
      } else if (
        targetPath !== '/' &&
        !targetPath.endsWith('/') &&
        !targetPath.split('/').pop()?.includes('.')
      ) {
        targetPath = `${targetPath}/`;
        needsRedirect = true;
      }

      if (needsRedirect) {
        const destination = `https://yearsdays.com${targetPath}${url.search}`;
        return new Response(null, {
          status: 301,
          headers: {
            Location: destination,
            'Cache-Control': 'public, max-age=0, must-revalidate',
          },
        });
      }
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get('content-type') || '';
    const isNoEdgeCache =
      contentType.includes('text/html') ||
      contentType.includes('application/xml') ||
      url.pathname === '/robots.txt' ||
      url.pathname.endsWith('.xml');

    if (isNoEdgeCache) {
      const headers = new Headers(assetResponse.headers);
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    return assetResponse;
  },
};
