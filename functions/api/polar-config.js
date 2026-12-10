import { jsonResponse } from './_polar.js';

export async function onRequestGet({ env }) {
  return jsonResponse({
    products: {
      'digital-avatar-pack': env?.VITE_POLAR_PRODUCT_ID_AVATAR_PACK || '',
      'digital-room-bundle': env?.VITE_POLAR_PRODUCT_ID_ROOM_BUNDLE || '',
      'digital-routine-templates': env?.VITE_POLAR_PRODUCT_ID_TEMPLATE_KIT || '',
      'saas-miniroom-pro': env?.VITE_POLAR_PRODUCT_ID_SAAS_PRO || '',
    },
  });
}
