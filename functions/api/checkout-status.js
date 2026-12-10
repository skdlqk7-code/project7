import { isUuid, jsonResponse, polarApiFetch } from './_polar.js';

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const checkoutId = (url.searchParams.get('id') || '').trim();

  if (!isUuid(checkoutId)) {
    return jsonResponse({ error: 'INVALID_CHECKOUT_ID', message: '유효하지 않은 Checkout ID입니다.' }, 400);
  }

  const result = await polarApiFetch(env, `/v1/checkouts/${encodeURIComponent(checkoutId)}`, {
    method: 'GET',
  });

  if (!result.ok) {
    return jsonResponse(
      {
        error: result.data?.error || 'POLAR_CHECKOUT_FETCH_FAILED',
        message: result.data?.message || '결제 상태를 조회하지 못했습니다.',
      },
      result.status >= 400 ? result.status : 502
    );
  }

  const data = result.data;
  return jsonResponse({
    id: data.id,
    status: data.status,
    amount: data.total_amount ?? data.amount ?? null,
    currency: data.currency || 'usd',
    productName: data.product?.name || null,
    customerEmail: data.customer_email || null,
  });
}
