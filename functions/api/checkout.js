import {
  getAllowedProductIds,
  isUuid,
  jsonResponse,
  polarApiFetch,
} from './_polar.js';

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'INVALID_JSON', message: '올바른 JSON 요청이 아닙니다.' }, 400);
  }

  const requestedProductId = body?.productId;
  if (typeof requestedProductId !== 'string') {
    return jsonResponse({ error: 'INVALID_PRODUCT_ID', message: 'Product ID must be a string.' }, 400);
  }

  const productId = requestedProductId.trim();
  if (!isUuid(productId)) {
    return jsonResponse({ error: 'INVALID_PRODUCT_ID', message: '유효하지 않은 Product ID 형식입니다.' }, 400);
  }

  const allowedIds = getAllowedProductIds(env);
  if (!allowedIds.has(productId)) {
    return jsonResponse({ error: 'PRODUCT_NOT_ALLOWED', message: '허용되지 않은 상품 ID입니다.' }, 403);
  }

  const origin = new URL(request.url).origin;
  const payload = {
    products: [productId],
    success_url: `${origin}/?checkout_id={CHECKOUT_ID}`,
    return_url: `${origin}/`,
    embed_origin: origin,
  };

  const customerEmail = typeof body?.customerEmail === 'string' ? body.customerEmail.trim() : '';
  if (customerEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
    payload.customer_email = customerEmail;
  }

  const result = await polarApiFetch(env, '/v1/checkouts/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  if (!result.ok) {
    const message =
      result.data?.message ||
      result.data?.detail ||
      'Polar 체크아웃 세션을 생성하지 못했습니다.';
    return jsonResponse(
      {
        error: result.data?.error || 'POLAR_CHECKOUT_CREATE_FAILED',
        message,
      },
      result.status >= 400 ? result.status : 502
    );
  }

  return jsonResponse({
    checkoutId: result.data.id,
    url: result.data.url,
    status: result.data.status,
  });
}
