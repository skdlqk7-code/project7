/**
 * Polar Merchant of Record (MoR) 및 Acceptable Use Policy(AUP) 준수 설정
 *
 * Polar 심사 체크리스트(Finance -> Account)에 맞춰 모든 유료 상품은
 * 소프트웨어/SaaS, 다운로드형 디지털 에셋, 디지털 템플릿·가이드 카테고리로만 구성합니다.
 * 실물 배송, 오프라인 인력 서비스(원데이 클래스 등), 마켓플레이스, 가상화폐/충전 캐시,
 * 광고·스폰서십 판매, 미성년자 대상 상품은 취급하지 않습니다.
 */

export const POLAR_SERVER = import.meta.env.VITE_POLAR_SERVER || 'sandbox';
export const PRIMARY_POLAR_PRODUCT_ID = import.meta.env.VITE_POLAR_PRODUCT_ID_AVATAR_PACK || '';

export const POLAR_CONFIG = {
  organizationName: '동네 워밍업 (Warmup Digital Studio)',
  merchantOfRecord: 'Polar Software, Inc.',
  siteUrl: 'https://project7-5ve.pages.dev',
  // Polar Dashboard의 Verified Support Email과 동일한 공식 지원 이메일을 VITE_SUPPORT_EMAIL로 설정하세요.
  supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || 'support@project7-5ve.pages.dev',
  customerPortalUrl: import.meta.env.VITE_POLAR_PORTAL_URL || '',
  minimumAge: 18,
  currency: 'USD',
  refundWindowDays: 14,
};

export const POLAR_POLICY_LINKS = [
  { label: '이용약관 (Terms)', href: '/terms' },
  { label: '환불 정책 (Refund)', href: '/refund' },
  { label: '개인정보처리방침', href: '/privacy' },
  { label: 'Polar AUP 준수 안내', href: '/acceptable-use' },
  { label: '고객 지원 문의', href: '/contact' },
];

export const POLAR_AUP_GUARDS = [
  {
    id: 'digital-only',
    title: '100% 디지털 상품 · 소프트웨어 전용',
    detail: '모든 유료 상품은 다운로드 파일(.svg, .png, .pdf, .json) 또는 웹 SaaS 라이선스 키로만 제공됩니다.',
  },
  {
    id: 'no-prohibited-models',
    title: '금지 비즈니스 모델 완전 배제',
    detail: '실물 배송, 오프라인 대면 강의·인력 서비스, 마켓플레이스, 충전식 가상 캐시 잔액, 랜덤박스, 광고·스폰서십을 판매하지 않습니다.',
  },
  {
    id: 'adults-only',
    title: '만 18세 이상 성인 전용',
    detail: '본 서비스와 모든 디지털 상품은 만 18세 이상 성인을 대상으로 제공되며 미성년자를 대상으로 하지 않습니다.',
  },
  {
    id: 'mor-transparency',
    title: 'Polar Merchant of Record 투명 고지',
    detail: '모든 결제는 공인 Merchant of Record인 Polar Software, Inc.를 통해 처리되며 세금·영수증·구독 관리를 지원합니다.',
  },
];

export const POLAR_PRODUCTS = [
  {
    id: 'digital-avatar-pack',
    polarProductId:
      import.meta.env.VITE_POLAR_PRODUCT_ID_AVATAR_PACK || PRIMARY_POLAR_PRODUCT_ID,
    polarCategory: 'Digital Products · Design Assets',
    badge: 'Polar 결제 연동됨',
    title: '도트 미니미 아바타 SVG·PNG 에셋 팩',
    tagline: '픽셀 스타일 캐릭터 파츠 30종 + 벡터 소스 즉시 다운로드',
    description:
      '웹 프로필, 사이드 프로젝트, 디지털 노트에 바로 활용할 수 있는 도트 미니미 캐릭터(헤어·의상·소품·이펙트) SVG 및 고해상도 PNG 스프라이트 번들입니다.',
    billingType: 'one_time',
    billingLabel: '1회 결제 · 영구 다운로드',
    priceDisplay: '$9',
    priceDetail: 'VAT 별도(결제 시 Polar 자동 계산)',
    deliverables: [
      'SVG 벡터 파츠 파일 30종 + 투명 배경 PNG(512px) 세트',
      '라이선스 범위: 개인 및 1개 상업용 웹/앱 프로젝트 사용권',
      'Polar 결제 완료 즉시 디지털 파일 다운로드 링크 제공',
    ],
    excludes: '실물 굿즈 배송 없음 · 맞춤형 인력 디자인 대행 없음',
    checkoutUrl: import.meta.env.VITE_POLAR_CHECKOUT_AVATAR_PACK || '',
  },
  {
    id: 'digital-room-bundle',
    polarProductId: import.meta.env.VITE_POLAR_PRODUCT_ID_ROOM_BUNDLE || '',
    polarCategory: 'Digital Products · Design Assets',
    badge: '2D 룸 에셋 번들',
    title: '2D 미니 라운지 배경 & 인테리어 에셋 번들',
    tagline: '4종 픽셀 룸 테마 + 5종 실내 소품 그래픽 & CSS 팔레트',
    description:
      '거실, 달빛공원, 노천카페, 선셋 비치 4종 2D 라운지 배경 레이아웃과 러그·턴테이블·화분·무드등·티테이블 디지털 그래픽 및 Tailwind 컬러 프리셋을 제공합니다.',
    billingType: 'one_time',
    billingLabel: '1회 결제 · 영구 다운로드',
    priceDisplay: '$14',
    priceDetail: 'VAT 별도(결제 시 Polar 자동 계산)',
    deliverables: [
      '2D 픽셀 룸 테마 4종(SVG/PNG) 및 인테리어 소품 5종 에셋',
      '웹 적용용 CSS 변수 & Tailwind 토큰 JSON 스니펫',
      'Polar 결제 완료 즉시 ZIP 아카이브 다운로드',
    ],
    excludes: '실물 인테리어 소품 배송 없음 · 오프라인 공간 대여 없음',
    checkoutUrl: import.meta.env.VITE_POLAR_CHECKOUT_ROOM_BUNDLE || '',
  },
  {
    id: 'digital-routine-templates',
    polarProductId: import.meta.env.VITE_POLAR_PRODUCT_ID_TEMPLATE_KIT || '',
    polarCategory: 'Digital Products · Templates & E-book',
    badge: '디지털 템플릿 · 전자책',
    title: '소모임·루틴 운영 디지털 가이드 & 템플릿 키트',
    tagline: 'PDF 실무 가이드 + Notion/Markdown 체크리스트 + 대화 카드 덱',
    description:
      '온라인·로컬 소모임 호스트가 모임 공지, 산책 동선 체크, 노쇼 방지 안내, 아이스브레이킹 질문을 체계적으로 준비할 수 있도록 구성된 디지털 문서 및 템플릿 모음입니다.',
    billingType: 'one_time',
    billingLabel: '1회 결제 · 영구 다운로드',
    priceDisplay: '$12',
    priceDetail: 'VAT 별도(결제 시 Polar 자동 계산)',
    deliverables: [
      '모임 운영·글쓰기 실무 디지털 가이드북 (PDF, 40p 분량)',
      '모임 공지·체크리스트·산책 플래너 Notion & Markdown 템플릿',
      '상황별 워밍업 아이스브레이킹 질문 카드 덱 (JSON / CSV)',
    ],
    excludes: '오프라인 강의·행사 티켓·실제 모임 중개 서비스 포함 안 됨',
    checkoutUrl: import.meta.env.VITE_POLAR_CHECKOUT_TEMPLATE_KIT || '',
  },
  {
    id: 'saas-miniroom-pro',
    polarProductId: import.meta.env.VITE_POLAR_PRODUCT_ID_SAAS_PRO || '',
    polarCategory: 'Software & SaaS',
    badge: 'SaaS 월간 구독',
    title: '워밍업 미니룸 스튜디오 Pro 라이선스',
    tagline: '커스텀 아바타 SVG 내보내기 · 2D 라운지 프리셋 편집 소프트웨어',
    description:
      '브라우저 기반 2D 미니룸과 도트 아바타를 커스터마이징하고 SVG/JSON 설정으로 내보낼 수 있는 웹 소프트웨어(SaaS) Pro 플랜입니다. Polar License Key로 즉시 활성화됩니다.',
    billingType: 'subscription',
    billingLabel: '월간 구독 · 언제든 해지',
    priceDisplay: '$15 / 월',
    priceDetail: 'Polar 고객 포털에서 즉시 해지 가능',
    deliverables: [
      'Polar License Key 즉시 발급 및 SaaS Pro 기능 잠금 해제',
      '무제한 아바타 SVG 내보내기 & 커스텀 라운지 프리셋 저장',
      '큐레이션 대화 카드 덱 커스텀 에디터 소프트웨어 접근권',
    ],
    excludes: '실물 상품·인력 컨설팅·충전식 가상화폐(잔액) 제공 없음',
    checkoutUrl: import.meta.env.VITE_POLAR_CHECKOUT_SAAS_PRO || '',
  },
];

/**
 * Polar 공식 호스트 체크아웃 URL인지 검증합니다.
 */
export function isValidPolarCheckoutUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    const expectedHost = POLAR_SERVER === 'production' ? 'buy.polar.sh' : 'sandbox.polar.sh';
    return parsed.protocol === 'https:' && parsed.hostname === expectedHost;
  } catch {
    return false;
  }
}

export async function createPolarCheckoutSession({ productId, customerEmail }) {
  const response = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      productId,
      ...(customerEmail ? { customerEmail } : {}),
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data?.url) {
    const err = new Error(data?.message || 'Polar 결제 세션을 생성하지 못했습니다.');
    err.code = data?.error || 'CHECKOUT_ERROR';
    throw err;
  }
  return data;
}

export async function fetchPolarCheckoutStatus(checkoutId) {
  const response = await fetch(`/api/checkout-status?id=${encodeURIComponent(checkoutId)}`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message || '결제 상태를 확인하지 못했습니다.');
  }
  return data;
}
