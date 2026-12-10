import React, { useEffect, useState } from 'react';
import { PolarEmbedCheckout } from '@polar-sh/checkout/embed';
import AvatarRenderer from './AvatarRenderer';
import { AVATAR_CUSTOMIZE_OPTIONS, ROOM_INTERIOR_ITEMS } from '../constants/data';
import {
  POLAR_CONFIG,
  POLAR_PRODUCTS,
  POLAR_AUP_GUARDS,
  POLAR_POLICY_LINKS,
  isValidPolarCheckoutUrl,
  createPolarCheckoutSession,
} from '../constants/polarConfig';
import {
  ShieldCheck,
  Sparkles,
  Download,
  ExternalLink,
  CheckCircle2,
  X,
  Mail,
  FileCheck2,
  PackageCheck,
  LoaderCircle,
} from 'lucide-react';

export default function AvatarStore({
  myAvatar,
  setMyAvatar,
  initialTab = 'store',
  onCheckoutSuccess,
}) {
  // 'store' | 'gender' | 'hair' | 'outfit' | 'acc' | 'interior'
  const [activeCategory, setActiveCategory] = useState(initialTab);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [customerEmail, setCustomerEmail] = useState('');
  const [isCreatingCheckout, setIsCreatingCheckout] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState('');
  const [previewToast, setPreviewToast] = useState('');
  const [polarProducts, setPolarProducts] = useState(POLAR_PRODUCTS);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/polar-config')
      .then((response) => (response.ok ? response.json() : null))
      .then((config) => {
        if (cancelled || !config?.products) return;
        setPolarProducts((products) =>
          products.map((product) => ({
            ...product,
            polarProductId: config.products[product.id] || product.polarProductId,
          }))
        );
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const isFemale = (myAvatar.gender || 'female') === 'female';

  const currentHairList = isFemale
    ? AVATAR_CUSTOMIZE_OPTIONS.femaleHair
    : AVATAR_CUSTOMIZE_OPTIONS.maleHair;

  const currentOutfitList = isFemale
    ? AVATAR_CUSTOMIZE_OPTIONS.femaleOutfits
    : AVATAR_CUSTOMIZE_OPTIONS.maleOutfits;

  const showToast = (msg) => {
    setPreviewToast(msg);
    setTimeout(() => setPreviewToast(''), 2600);
  };

  const openProductCheckout = (product) => {
    setSelectedProduct(product);
    setAdultConfirmed(false);
    setCheckoutNotice('');
  };

  const openPolarOverlayOrRedirect = async (checkoutUrl, checkoutId) => {
    try {
      const embed = await PolarEmbedCheckout.create(checkoutUrl, { theme: 'light' });
      embed.addEventListener('success', (event) => {
        if (event.detail?.redirect && event.detail?.successURL) {
          window.location.assign(event.detail.successURL);
          return;
        }
        if (checkoutId) {
          onCheckoutSuccess?.(checkoutId);
        }
      });
      setSelectedProduct(null);
    } catch {
      window.location.assign(checkoutUrl);
    }
  };

  const handleProceedToPolar = async (e) => {
    e.preventDefault();
    if (!selectedProduct || !adultConfirmed || isCreatingCheckout) return;

    setCheckoutNotice('');

    if (isValidPolarCheckoutUrl(selectedProduct.checkoutUrl)) {
      setIsCreatingCheckout(true);
      try {
        await openPolarOverlayOrRedirect(selectedProduct.checkoutUrl, null);
      } finally {
        setIsCreatingCheckout(false);
      }
      return;
    }

    if (selectedProduct.polarProductId) {
      setIsCreatingCheckout(true);
      try {
        const session = await createPolarCheckoutSession({
          productId: selectedProduct.polarProductId,
          customerEmail: customerEmail.trim(),
        });
        await openPolarOverlayOrRedirect(session.url, session.checkoutId);
      } catch (err) {
        setCheckoutNotice(
          err?.message ||
            'Polar 결제 세션을 생성할 수 없습니다. Cloudflare Pages 환경 변수(POLAR_ACCESS_TOKEN) 설정 여부를 확인해 주세요.'
        );
      } finally {
        setIsCreatingCheckout(false);
      }
      return;
    }

    setCheckoutNotice(
      '이 상품의 Polar Product ID 또는 Checkout Link가 아직 연결되지 않았습니다. VITE_POLAR_PRODUCT_ID_* 또는 VITE_POLAR_CHECKOUT_* 값을 설정해 주세요.'
    );
  };

  return (
    <div className="space-y-4">
      {/* 상단 타이틀 & Polar MoR 고지 */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-stone-900">디지털 스튜디오 & Polar 스토어</h2>
          <p className="text-xs text-stone-500">
            도트 아바타·2D 라운지 에셋 다운로드 및 SaaS 라이선스 (실물·인력 서비스 없음)
          </p>
        </div>
        <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#00D084]/15 text-[#008A56] text-[10px] font-black border border-[#00D084]/30 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" /> Polar MoR
        </span>
      </div>

      {previewToast && (
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold text-center">
          {previewToast}
        </div>
      )}

      {/* 내 도트 아바타 피팅 쇼케이스 (무료 브라우저 미리보기) */}
      <div className="p-4 rounded-3xl bg-gradient-to-b from-white to-[#FAF6F2] border border-stone-200 flex flex-col items-center shadow-xs">
        <div className="py-1">
          <AvatarRenderer
            gender={myAvatar.gender || 'female'}
            hair={myAvatar.hair || (isFemale ? 'long-wave' : 'dandy')}
            outfit={myAvatar.outfit || (isFemale ? 'dress-pink' : 'hoodie-navy')}
            accessory={myAvatar.accessory}
            effect={myAvatar.effect}
            size="xl"
          />
        </div>

        <div className="mt-2 text-center w-full max-w-xs">
          <div className="flex items-center justify-center gap-1.5">
            <span className="font-bold text-sm text-stone-900">{myAvatar.name}</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-medium">
              {isFemale ? '여성 미니미' : '남성 미니미'}
            </span>
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            모든 착장·배경 스타일은 브라우저에서 무료로 미리 조합해볼 수 있습니다.
          </p>
        </div>
      </div>

      {/* 카테고리 탭: Polar 디지털 스토어 + 무료 피팅룸 탭 */}
      <div className="grid grid-cols-6 gap-1 bg-stone-100 p-1 rounded-2xl text-[11px] font-bold">
        {[
          { id: 'store', label: '스토어' },
          { id: 'gender', label: '성별' },
          { id: 'hair', label: '헤어' },
          { id: 'outfit', label: '의상' },
          { id: 'acc', label: '소품' },
          { id: 'interior', label: '라운지' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveCategory(tab.id)}
            className={`py-2 rounded-xl transition-all cursor-pointer text-center ${
              activeCategory === tab.id
                ? 'bg-white text-[#6B2896] shadow-xs font-black'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 0. Polar 공식 디지털 상품 & SaaS 스토어 */}
      {activeCategory === 'store' && (
        <div className="space-y-3.5">
          <div className="p-3.5 rounded-2xl bg-[#6B2896]/5 border border-[#6B2896]/20 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#6B2896]">
              <FileCheck2 className="w-4 h-4" />
              <span>Polar Acceptable Use Policy 준수 디지털 스토어</span>
            </div>
            <p className="text-[11px] leading-relaxed text-stone-600">
              모든 유료 상품은 <strong>Polar Software, Inc.</strong>(Merchant of Record)를 통해 결제되는
              소프트웨어·다운로드형 디지털 에셋·디지털 템플릿입니다. 충전식 가상 캐시, 실물 배송, 오프라인
              대면 수업/인력 서비스, 마켓플레이스 중개는 일절 판매하지 않습니다.
            </p>
          </div>

          {polarProducts.map((product) => (
            <article
              key={product.id}
              className="p-4 rounded-3xl bg-white border border-purple-100 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-block text-[10px] font-black px-2.5 py-0.5 rounded-full bg-purple-50 text-[#6B2896]">
                      {product.polarCategory}
                    </span>
                    {product.polarProductId && (
                      <span className="inline-block text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#008A56] border border-emerald-200">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-black text-stone-900 mt-1.5">{product.title}</h3>
                  <p className="text-[11px] font-semibold text-[#008A56] mt-0.5">{product.tagline}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-base font-black text-[#6B2896]">{product.priceDisplay}</p>
                  <p className="text-[10px] text-stone-400">{product.billingLabel}</p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-stone-600">{product.description}</p>

              <ul className="space-y-1 bg-stone-50 rounded-2xl p-3 text-[11px] text-stone-700">
                {product.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#008A56] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[10px] text-stone-400 font-medium">
                제외 안내: {product.excludes}
              </p>

              <button
                type="button"
                onClick={() => openProductCheckout(product)}
                className="w-full py-3 rounded-2xl bg-[#6B2896] hover:bg-[#521c75] text-white text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                Polar Checkout으로 자세히 보기 · 구매
              </button>
            </article>
          ))}

          {/* Polar 심사/규정 준수 요약 카드 */}
          <section className="p-4 rounded-3xl bg-white border border-stone-200 space-y-2.5">
            <h3 className="text-xs font-black text-stone-900 flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4 text-[#008A56]" />
              거래 투명성 및 규정 준수 안내
            </h3>
            <div className="space-y-2">
              {POLAR_AUP_GUARDS.map((guard) => (
                <div key={guard.id} className="text-[11px] leading-relaxed text-stone-600">
                  <strong className="text-stone-800">• {guard.title}:</strong> {guard.detail}
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-600 space-y-1">
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#6B2896]" />
                <span>
                  공식 고객 지원:{' '}
                  <a
                    href={`mailto:${POLAR_CONFIG.supportEmail}`}
                    className="font-bold text-[#6B2896] underline"
                  >
                    {POLAR_CONFIG.supportEmail}
                  </a>
                </span>
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[10px]">
                {POLAR_POLICY_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-stone-500 hover:text-[#6B2896] underline"
                  >
                    {link.label}
                  </a>
                ))}
                {POLAR_CONFIG.customerPortalUrl && (
                  <a
                    href={POLAR_CONFIG.customerPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#008A56] font-bold underline"
                  >
                    Polar 주문·구독 포털
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 1. 성별 체형 */}
      {activeCategory === 'gender' && (
        <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-xs">
          <h3 className="text-xs font-bold text-stone-600">성별 기본 체형 (무료 미리보기)</h3>
          <div className="grid grid-cols-2 gap-3">
            {AVATAR_CUSTOMIZE_OPTIONS.gender.map((g) => {
              const selected = (myAvatar.gender || 'female') === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() =>
                    setMyAvatar((prev) => ({
                      ...prev,
                      gender: g.id,
                      hair: g.id === 'female' ? 'long-wave' : 'dandy',
                      outfit: g.id === 'female' ? 'dress-pink' : 'hoodie-navy',
                    }))
                  }
                  className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                    selected
                      ? 'border-[#6B2896] bg-[#6B2896]/5 ring-2 ring-[#6B2896]/20 font-bold text-stone-900'
                      : 'border-stone-200 hover:border-stone-300 text-stone-600'
                  }`}
                >
                  <span className="text-3xl">{g.icon}</span>
                  <span className="text-xs">{g.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. 도트 헤어 */}
      {activeCategory === 'hair' && (
        <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-xs">
          <h3 className="text-xs font-bold text-stone-600">도트 헤어스타일 (무료 미리보기)</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {currentHairList.map((h) => {
              const selected = myAvatar.hair === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setMyAvatar((prev) => ({ ...prev, hair: h.id }))}
                  className={`p-3 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                    selected
                      ? 'border-[#6B2896] bg-[#6B2896]/5 ring-2 ring-[#6B2896]/20 text-stone-900 font-bold'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <span className="text-2xl">{h.preview}</span>
                  <div className="text-left">
                    <p className="text-xs font-semibold">{h.name}</p>
                    <p className="text-[10px] text-stone-400">자유 미리보기</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. 의상 미리보기 (에셋 팩 연동) */}
      {activeCategory === 'outfit' && (
        <div className="space-y-2.5">
          {currentOutfitList.map((item) => {
            const equipped = myAvatar.outfit === item.id;
            return (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.preview}</span>
                  <div>
                    <p className="text-xs font-bold text-stone-900">{item.name}</p>
                    <p className="text-[11px] text-stone-500">{item.desc}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMyAvatar((prev) => ({ ...prev, outfit: item.id }));
                    showToast(`[${item.name}] 미리보기 착장이 적용되었습니다.`);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    equipped ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-900 text-white'
                  }`}
                >
                  {equipped ? '적용중' : '미리보기'}
                </button>
              </div>
            );
          })}
          <button
            type="button"
            onClick={() => setActiveCategory('store')}
            className="w-full py-2.5 rounded-2xl bg-purple-50 text-[#6B2896] text-xs font-bold border border-purple-100 cursor-pointer hover:bg-purple-100 transition-colors"
          >
            SVG·PNG 원본 에셋 팩은 [스토어] 탭에서 다운로드할 수 있어요 →
          </button>
        </div>
      )}

      {/* 4. 도트 소품 미리보기 */}
      {activeCategory === 'acc' && (
        <div className="space-y-2.5">
          {AVATAR_CUSTOMIZE_OPTIONS.accessories.map((item) => {
            const isNone = item.id === 'acc-none';
            const equipped = isNone ? !myAvatar.accessory : myAvatar.accessory === item.id;
            return (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.preview}</span>
                  <div>
                    <p className="text-xs font-bold text-stone-900">{item.name}</p>
                    {item.desc && <p className="text-[11px] text-stone-500">{item.desc}</p>}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMyAvatar((prev) => ({
                      ...prev,
                      accessory: isNone ? null : item.id,
                    }));
                    showToast(
                      isNone ? '소품 착용을 해제했습니다.' : `[${item.name}] 소품 미리보기가 적용되었습니다.`
                    );
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    equipped ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-900 text-white'
                  }`}
                >
                  {equipped ? '적용중' : '미리보기'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 5. 2D 룸 인테리어 에셋 미리보기 */}
      {activeCategory === 'interior' && (
        <div className="space-y-2.5">
          <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100 text-xs text-[#6B2896] font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>아래 2D 라운지 디지털 소품은 라이브룸 프리뷰에 배치되며, 원본 SVG/PNG는 스토어에서 제공합니다.</span>
          </div>

          {ROOM_INTERIOR_ITEMS.map((item) => {
            const equipped = (myAvatar.ownedItems || []).includes(item.id);
            return (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{item.emoji}</span>
                  <div>
                    <p className="text-xs font-bold text-stone-900">{item.name}</p>
                    <p className="text-[11px] text-stone-500">{item.desc}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMyAvatar((prev) => {
                      const list = prev.ownedItems || [];
                      const next = list.includes(item.id)
                        ? list.filter((id) => id !== item.id)
                        : [...list, item.id];
                      return { ...prev, ownedItems: next };
                    });
                    showToast(
                      equipped
                        ? `[${item.name}] 미리보기 배치를 해제했습니다.`
                        : `[${item.name}] 2D 라운지 미리보기에 배치했습니다.`
                    );
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    equipped ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-900 text-white'
                  }`}
                >
                  {equipped ? '배치중' : '룸에 배치'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Polar Checkout 확인 모달 */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onMouseDown={(e) => e.target === e.currentTarget && setSelectedProduct(null)}
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-labelledby="polar-checkout-title"
            onSubmit={handleProceedToPolar}
            className="w-full max-w-[400px] bg-white rounded-3xl p-5 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <span className="text-[10px] font-black text-[#6B2896] uppercase tracking-wider">
                  {selectedProduct.polarCategory}
                </span>
                <h3 id="polar-checkout-title" className="font-black text-base text-stone-900 mt-0.5">
                  {selectedProduct.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="닫기"
                className="p-1 rounded-full hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5 text-stone-400" />
              </button>
            </div>

            <p className="text-xs leading-relaxed text-stone-600">{selectedProduct.description}</p>

            <div className="p-3.5 rounded-2xl bg-stone-50 space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>결제 방식:</span>
                <span className="font-bold">{selectedProduct.billingLabel}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Merchant of Record:</span>
                <span className="font-bold">{POLAR_CONFIG.merchantOfRecord}</span>
              </div>
              {selectedProduct.polarProductId && (
                <div className="flex justify-between gap-2 text-stone-500 text-[10px]">
                  <span>Product ID:</span>
                  <span className="font-mono truncate">{selectedProduct.polarProductId}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B2896] font-black pt-1.5 border-t border-stone-200">
                <span>판매 가격:</span>
                <span>{selectedProduct.priceDisplay} ({selectedProduct.priceDetail})</span>
              </div>
            </div>

            <div>
              <label htmlFor="polar-customer-email" className="block text-[11px] font-bold text-stone-700 mb-1">
                영수증 · 다운로드 링크 수신 이메일 <span className="font-normal text-stone-400">선택</span>
              </label>
              <input
                id="polar-customer-email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="name@example.com (결제창에서도 입력 가능)"
                className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#6B2896]/20 focus:border-[#6B2896]"
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-stone-700">포함 디지털 제공 내역</p>
              <ul className="space-y-1 text-[11px] text-stone-600">
                {selectedProduct.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#008A56] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[10px] text-stone-400 pt-1">
                * {selectedProduct.excludes}
              </p>
            </div>

            <label className="flex items-start gap-2 p-3 rounded-2xl bg-purple-50/70 border border-purple-100 text-[11px] text-stone-700 cursor-pointer">
              <input
                type="checkbox"
                checked={adultConfirmed}
                onChange={(e) => setAdultConfirmed(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 accent-[#6B2896]"
              />
              <span>
                본인은 만 {POLAR_CONFIG.minimumAge}세 이상 성인이며,{' '}
                <a href="/terms" className="underline font-bold text-[#6B2896]">이용약관</a>,{' '}
                <a href="/refund" className="underline font-bold text-[#6B2896]">환불 정책</a> 및{' '}
                <a href="/acceptable-use" className="underline font-bold text-[#6B2896]">Polar AUP 준수 안내</a>를
                확인했습니다.
              </span>
            </label>

            {checkoutNotice && (
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-[11px] leading-relaxed text-amber-900">
                {checkoutNotice}
              </div>
            )}

            <button
              type="submit"
              disabled={!adultConfirmed || isCreatingCheckout}
              className="w-full py-3.5 rounded-2xl bg-[#6B2896] hover:bg-[#521c75] disabled:bg-stone-300 disabled:cursor-not-allowed text-white text-xs font-black shadow-md cursor-pointer transition-colors flex items-center justify-center gap-1.5"
            >
              {isCreatingCheckout ? (
                <LoaderCircle className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ExternalLink className="w-3.5 h-3.5" />
              )}
              {isCreatingCheckout ? 'Polar 결제창 준비 중…' : 'Polar 공식 결제로 진행'}
            </button>

            <p className="text-center text-[10px] text-stone-400">
              결제·환불·영수증 문의: {POLAR_CONFIG.supportEmail}
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
