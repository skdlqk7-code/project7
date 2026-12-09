import React from 'react';
import { Plus, Play, ShieldCheck, Flame, Heart, MessageSquare, ChevronRight, Sparkles, ShoppingBag, ArrowUpRight, LifeBuoy } from 'lucide-react';
import AvatarRenderer from './AvatarRenderer';
import { POLAR_PRODUCTS } from '../constants/polarConfig';

export default function HomeFeed({
  selectedDistrict,
  selectedPeople,
  categoryFilter,
  setCategoryFilter,
  rooms,
  posts = [],
  onSelectRoomDetail,
  onEnterRoom,
  onOpenCreateModal,
  onSelectPostDetail,
  onGoToBoardTab,
  onOpenPartnerInquiry,
  onOpenDigitalStore,
}) {
  const filteredRooms =
    categoryFilter === '전체'
      ? rooms
      : rooms.filter((r) => r.category === categoryFilter);

  // 인기글 자동 선별: 좋아요 수 기준 내림차순 상위 3개
  const popularPosts = [...posts]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3);

  return (
    <>
      {/* CU BI 스타일 맞춤 추천 헤더 배너: 퍼플 그라데이션 & 라임 포인트 */}
      <div className="p-4.5 rounded-3xl bg-gradient-to-br from-[#6B2896] to-[#4A156B] text-white flex items-center justify-between shadow-md relative overflow-hidden">
        {/* 은은한 네온 라임 빛 배경 데코 */}
        <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-[#00D084]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
            <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[#00D084] text-[#00472C] uppercase tracking-wider inline-flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" /> {selectedDistrict} 동네 워밍업
          </span>
          <h2 className="text-base font-extrabold mt-1.5 leading-snug">
            오늘 시작할 수 있는<br />동네 활동을 찾아보세요
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenCreateModal}
          className="relative z-10 px-3.5 py-2.5 rounded-2xl bg-white hover:bg-stone-50 text-[#6B2896] text-xs font-black flex items-center gap-1 shrink-0 cursor-pointer shadow-sm transition-transform active:scale-95"
        >
          <Plus className="w-3.5 h-3.5 text-[#6B2896]" /> 방 개설
        </button>
      </div>

      {/* Polar 디지털 스토어 하이라이트 배너 */}
      <button
        type="button"
        onClick={onOpenDigitalStore}
        className="group w-full rounded-3xl border border-purple-100 bg-gradient-to-r from-white via-purple-50/70 to-emerald-50/70 p-4 text-left shadow-xs transition-all hover:border-[#6B2896]/30 hover:shadow-md active:scale-[0.99] cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6B2896]/10 text-[#6B2896]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#008A56]">Polar Digital Store</span>
            <h3 className="mt-0.5 text-sm font-extrabold text-stone-900">도트 아바타·2D 라운지 디지털 에셋 & SaaS</h3>
            <p className="mt-1 text-[10px] leading-relaxed text-stone-500">
              SVG/PNG 에셋 팩 · 운영 템플릿 · 스튜디오 Pro 라이선스 즉시 다운로드
            </p>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B2896] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </button>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {['전체', '마미모임', '동네루틴', '취미기록'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3.5 py-1.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#6B2896] text-white shadow-xs scale-105'
                : 'bg-white text-stone-600 border border-purple-100 hover:border-[#6B2896]/40'
            }`}
          >
            {cat === '마미모임' && '🍼 '}
            {cat === '동네루틴' && '🏃 '}
            {cat === '취미기록' && '🎨 '}
            {cat}
          </button>
        ))}
      </div>

      {/* 메인 섹션: 라운지 미리보기 피드 */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black text-stone-800 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#6B2896]" />
            {categoryFilter === '전체' ? '2D 워밍업 라운지 (미리보기)' : `${categoryFilter} 라운지 (미리보기)`}
          </h3>
          <span className="text-[10px] text-stone-400 font-bold">UI 샘플 예시</span>
        </div>

        {filteredRooms.map((room) => (
          <React.Fragment key={room.id}>
            <div
              onClick={() => onSelectRoomDetail(room)}
              className="p-4 rounded-3xl bg-white border border-purple-50 hover:border-[#6B2896]/50 transition-all cursor-pointer space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                    room.category === '마미모임'
                      ? 'bg-[#6B2896]/10 text-[#6B2896]'
                      : room.category === '동네루틴'
                      ? 'bg-[#00D084]/15 text-[#008A56]'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {room.badge}
                </span>
                <span className="text-[11px] font-bold text-stone-500">
                  {room.mode} · {room.current}/{room.max}명
                </span>
              </div>

              <div>
                <h4 className="font-extrabold text-sm text-stone-900">{room.title}</h4>
                <p className="text-xs text-stone-500 mt-0.5">{room.subtitle}</p>
              </div>

              <div className="text-[11px] text-[#008A56] bg-[#00D084]/10 px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#008A56]" />
                <span className="truncate">{room.noShowNote}</span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex -space-x-1.5">
                  {(room.members || []).map((m) => (
                    <div key={m.id} className="relative z-10">
                      <AvatarRenderer
                        gender={m.gender || 'female'}
                        hair={m.hair || 'long-wave'}
                        outfit={m.outfit || 'dress-pink'}
                        accessory={m.accessory}
                        size="sm"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnterRoom(room);
                  }}
                  className="px-3.5 py-1.5 rounded-2xl bg-[#6B2896] hover:bg-[#521c75] text-white text-xs font-black flex items-center gap-1 cursor-pointer shadow-xs transition-colors"
                >
                  <Play className="w-3 h-3 fill-current text-[#00D084]" /> 입장하기
                </button>
              </div>
            </div>

          </React.Fragment>
        ))}
      </section>

      {/* 하단 실시간 인기 이야기 섹션 */}
      <section className="space-y-3 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#FF4B4B] fill-[#FF4B4B]" />
            <h3 className="text-xs font-black text-stone-900">동네 인기 이야기</h3>
          </div>
          <button
            type="button"
            onClick={onGoToBoardTab}
            className="text-xs text-[#6B2896] hover:underline font-extrabold flex items-center cursor-pointer"
          >
            전체보기 <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {popularPosts.map((post, idx) => (
            <div
              key={post.id}
              onClick={() => onSelectPostDetail(post)}
              className="p-3.5 rounded-3xl bg-white border border-purple-50 hover:border-[#6B2896]/40 transition-all cursor-pointer space-y-2 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-50 text-[#6B2896] flex items-center gap-1">
                  🔥 인기 #{idx + 1} · {post.category}
                </span>
                <span className="text-[10px] text-stone-400 font-medium">{post.createdAt}</span>
              </div>

              <div>
                <h4 className="font-extrabold text-xs text-stone-900 line-clamp-1">
                  {post.title}
                </h4>
                <p className="text-xs text-stone-600 line-clamp-1 mt-0.5">
                  {post.content}
                </p>
              </div>

              <div className="flex items-center justify-between pt-1 text-[11px] text-stone-500">
                <span className="text-stone-700 font-bold">{post.author.name} ({post.author.district})</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-[#FF4B4B] font-bold">
                    <Heart className="w-3 h-3 fill-current" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1 text-stone-400 font-medium">
                    <MessageSquare className="w-3 h-3" /> 댓글 보기
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 서브 섹션: Polar 디지털 상품 쇼케이스 & 고객 지원 */}
      <section className="space-y-2.5 pt-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black text-stone-800">
            🛍️ Polar 디지털 에셋 · SaaS 상품
          </h3>
          <button
            type="button"
            onClick={onOpenDigitalStore}
            className="text-xs text-[#6B2896] hover:underline font-extrabold cursor-pointer"
          >
            스토어 열기 →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {POLAR_PRODUCTS.slice(0, 2).map((product) => (
            <div
              key={product.id}
              onClick={onOpenDigitalStore}
              className="p-4 rounded-3xl bg-white border border-purple-50 cursor-pointer space-y-1.5 hover:border-[#6B2896]/40 transition-all shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-50 text-[#6B2896]">
                  {product.polarCategory}
                </span>
                <span className="text-xs font-black text-[#6B2896]">{product.priceDisplay}</span>
              </div>
              <h4 className="font-extrabold text-sm text-stone-900">{product.title}</h4>
              <p className="text-[11px] text-stone-500">{product.tagline}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenPartnerInquiry}
          className="w-full p-3.5 rounded-2xl bg-white border border-stone-200 hover:border-[#6B2896]/40 flex items-center justify-between text-left cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <LifeBuoy className="w-4 h-4 text-[#008A56]" />
            <div>
              <p className="text-xs font-bold text-stone-800">디지털 라이선스 · 결제 · 서비스 문의</p>
              <p className="text-[10px] text-stone-400">Polar 주문, 다운로드 및 소프트웨어 지원 문의</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400" />
        </button>
      </section>
    </>
  );
}
