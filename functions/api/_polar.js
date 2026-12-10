const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value) {
  return typeof value === 'string' && UUID_REGEX.test(value.trim());
}

export function getPolarBaseUrl(env) {
  return env?.POLAR_SERVER === 'production'
    ? 'https://api.polar.sh'
    : 'https://sandbox-api.polar.sh';
}

export function getAllowedProductIds(env) {
  const allowed = new Set();
  const extra = env?.POLAR_ALLOWED_PRODUCT_IDS;
  if (typeof extra === 'string' && extra.trim()) {
    for (const raw of extra.split(',')) {
      const id = raw.trim();
      if (isUuid(id)) allowed.add(id);
    }
  }
  return allowed;
}

export function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function polarApiFetch(env, path, init = {}) {
  const token = env?.POLAR_ACCESS_TOKEN;
  if (!token) {
    return {
      ok: false,
      status: 503,
      data: {
        error: 'POLAR_ACCESS_TOKEN_NOT_CONFIGURED',
        message:
          'Cloudflare Pages 환경 변수(POLAR_ACCESS_TOKEN)가 아직 설정되지 않았습니다. 대시보드에서 Polar Organization Access Token을 등록해 주세요.',
      },
    };
  }

  const headers = new Headers(init.headers || {});
  headers.set('Authorization', `Bearer ${token}`);
  headers.set('Accept', 'application/json');
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (env?.POLAR_API_VERSION) {
    headers.set('Polar-Version', env.POLAR_API_VERSION);
  }

  const response = await fetch(`${getPolarBaseUrl(env)}${path}`, {
    ...init,
    headers,
  });

  const text = await response.text();
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text };
    }
  }

  return { ok: response.ok, status: response.status, data };
}
