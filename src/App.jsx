import React, { lazy, useEffect, useState } from 'react';
import {
  MapPin,
  ShoppingBag,
  Home,
  Compass,
  BookOpen,
  Mic,
  MessageCircle,
  Sparkles,
  X,
  KeyRound,
  LogIn,
  LogOut,
  CheckCircle2,
} from 'lucide-react';

import {
  INITIAL_ROOMS,
  ONBOARDING_MOMENTS,
  INITIAL_POSTS,
  INITIAL_FEEDS,
} from './constants/data';
import { POLAR_CONFIG, fetchPolarCheckoutStatus } from './constants/polarConfig';

import Onboarding from './components/Onboarding';
import AvatarRenderer from './components/AvatarRenderer';

const LiveRoom = lazy(() => import('./components/LiveRoom'));
const HomeFeed = lazy(() => import('./components/HomeFeed'));
const FeedTab = lazy(() => import('./components/FeedTab'));
const CommunityBoard = lazy(() => import('./components/CommunityBoard'));
const ChatTab = lazy(() => import('./components/ChatTab'));
const AvatarStore = lazy(() => import('./components/AvatarStore'));
const MySettings = lazy(() => import('./components/MySettings'));
const RoomDetailModal = lazy(() => import('./components/RoomDetailModal'));
const CreateRoomModal = lazy(() => import('./components/CreateRoomModal'));
const CatchphraseModal = lazy(() => import('./components/CatchphraseModal'));
const AuthModal = lazy(() => import('./components/AuthModal'));
const PartnerInquiryModal = lazy(() => import('./components/PartnerInquiryModal'));

export default function App() {
  // 1. 온보딩 상태 (사용자 지정 행정구역: 인천광역시 연수구 기본)
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [obStep, setObStep] = useState(1);
  const [selectedMoment, setSelectedMoment] = useState('');
  const [selectedPeople, setSelectedPeople] = useState([]);
  const [selectedCity, setSelectedCity] = useState('인천광역시');
  const [selectedDistrict, setSelectedDistrict] = useState('연수구');

  // 2. 6대 하단 탭: 'home' | 'feed' | 'board' | 'live' | 'chat' | 'avatar'
  const [activeTab, setActiveTab] = useState('home');
  const [showMySettingsModal, setShowMySettingsModal] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('전체');

  // 3. 회원가입 & 로그인 모달
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showPartnerInquiry, setShowPartnerInquiry] = useState(false);

  // 4. 만남의 암호 팝업
  const [showCatchphraseModal, setShowCatchphraseModal] = useState(false);

  // 5. 모임 & 게시판 & 피드 데이터
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [feeds, setFeeds] = useState(INITIAL_FEEDS);

  const [selectedRoomDetail, setSelectedRoomDetail] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPostDetail, setSelectedPostDetail] = useState(null);

  // 6. 활성 라이브룸 방
  const [activeRoom, setActiveRoom] = useState(INITIAL_ROOMS[0]);

  // 7. Polar 결제 결과 검증 상태
  const [checkoutResult, setCheckoutResult] = useState(null);

  const verifyCheckout = async (checkoutId) => {
    if (!checkoutId) return;
    setShowOnboarding(false);
    setActiveTab('avatar');
    setCheckoutResult({ loading: true, id: checkoutId });

    try {
      const statusData = await fetchPolarCheckoutStatus(checkoutId);
      setCheckoutResult({ loading: false, ...statusData });
    } catch (err) {
      setCheckoutResult({
        loading: false,
        id: checkoutId,
        error: err?.message || '결제 상태를 확인하지 못했습니다.',
      });
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkoutId = params.get('checkout_id');
    if (checkoutId) {
      verifyCheckout(checkoutId);
      params.delete('checkout_id');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
  }, []);

  // 8. 내 도트 아바타 상태 (브라우저 미리보기 전용, 가상 캐시 잔액 미사용)
  const [myAvatar, setMyAvatar] = useState({
    name: '나(현진)',
    gender: 'female',
    hair: 'long-wave',
    outfit: 'dress-pink',
    accessory: 'coffee',
    effect: 'sparkle',
    color: '#6B2896', // CU 시그니처 퍼플
    statusMsg: '오늘도 산뜻하게 워밍업!',
    ownedItems: ['item-coffee', 'item-sparkle'],
    x: 50,
    y: 50,
    speech: '혹시... 미니님이세요? 😊',
  });

  // 온보딩 완료 처리
  const handleFinishOnboarding = () => {
    const found = ONBOARDING_MOMENTS.find((m) => m.id === selectedMoment);
    if (found) {
      setCategoryFilter(found.defaultCat);
    }
    setShowOnboarding(false);
    setActiveTab('home');
    setTimeout(() => setShowCatchphraseModal(true), 400);
  };

  // 방 입장
  const enterRoom = (room) => {
    setActiveRoom(room);
    setSelectedRoomDetail(null);
    setActiveTab('live');
  };

  // 새 방 개설
  const handleCreateRoom = ({ title, category, mode, theme }) => {
    const created = {
      id: `custom-${Date.now()}`,
      category,
      badge:
        category === '마미모임'
          ? '🍼 새 마미방'
          : category === '동네루틴'
          ? '🏃 새 루틴방'
          : '🎨 새 취미방',
      title,
      subtitle: `${selectedCity} ${selectedDistrict} · 프리뷰 라운지 · ${mode}`,
      mode,
      theme: theme || 'living-room',
      current: 1,
      max: 5,
      noShowNote: '앱 화면 미리보기용 샘플 라운지 (실제 예약/결제 없음)',
      members: [],
    };
    setRooms((prev) => [created, ...prev]);
    setShowCreateModal(false);
    enterRoom(created);
  };

  // 로그인 성공 처리
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setMyAvatar((prev) => ({ ...prev, name: user.name }));
  };

  // ---------------- 1. 온보딩 화면 ----------------
  if (showOnboarding) {
    return (
      <Onboarding
        obStep={obStep}
        setObStep={setObStep}
        selectedMoment={selectedMoment}
        setSelectedMoment={setSelectedMoment}
        selectedPeople={selectedPeople}
        setSelectedPeople={setSelectedPeople}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        selectedDistrict={selectedDistrict}
        setSelectedDistrict={setSelectedDistrict}
        showWelcome={showWelcome}
        onStartSurvey={() => setShowWelcome(false)}
        onFinish={handleFinishOnboarding}
        onSkip={() => {
          setShowOnboarding(false);
          setTimeout(() => setShowCatchphraseModal(true), 400);
        }}
      />
    );
  }

  // ---------------- 2. 라이브 룸 (바람의나라 스타일 이동 + 2D 픽셀 배경) ----------------
  if (activeTab === 'live') {
    return (
      <LiveRoom
        activeRoom={activeRoom}
        myAvatar={myAvatar}
        setMyAvatar={setMyAvatar}
        onExit={() => setActiveTab('home')}
      />
    );
  }

  // ---------------- 3. 메인 쉘 (CU BI 스타일: 세련된 퍼플 & 라임 & 웜 화이트) ----------------
  return (
    <div className="min-h-screen bg-[#eceef5] flex justify-center font-sans">
      <div className="w-full max-w-[430px] bg-[#F6F7FB] min-h-screen flex flex-col justify-between relative shadow-2xl">
        {/* CU BI 스타일 상단 헤더: 세련된 퍼플 그라데이션 포인트 & 라임 악센트 */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 py-3.5 border-b border-purple-100 flex items-center justify-between shadow-xs">
          {/* 활동 지역 표시 및 변경 */}
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-xl bg-[#6B2896]/10 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#6B2896]" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-xs text-stone-900 truncate max-w-[120px]">
                  {selectedDistrict}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setObStep(3);
                    setShowOnboarding(true);
                  }}
                  className="text-[10px] text-[#6B2896] hover:underline font-bold cursor-pointer"
                >
                  변경
                </button>
              </div>
              <p className="text-[9px] text-stone-400 font-medium">{selectedCity}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* 만남의 암호 팝업 버튼 (CU 라임 그린 뱃지) */}
            <button
              type="button"
              onClick={() => setShowCatchphraseModal(true)}
              className="px-2.5 py-1 rounded-full bg-[#00D084]/15 hover:bg-[#00D084]/25 text-[#008A56] text-[10px] font-black flex items-center gap-1 cursor-pointer transition-colors border border-[#00D084]/30"
            >
              <KeyRound className="w-3 h-3 text-[#008A56]" />
              <span>암호🔑</span>
            </button>

            {/* 디지털 에셋 & SaaS 스토어 바로가기 */}
            <button
              type="button"
              onClick={() => setActiveTab('avatar')}
              className="px-2.5 py-1 rounded-full bg-purple-50 hover:bg-purple-100 text-[#6B2896] text-[10px] font-black flex items-center gap-1 cursor-pointer transition-colors border border-purple-200"
            >
              <ShoppingBag className="w-3 h-3 text-[#6B2896]" />
              <span>스토어</span>
            </button>

            {/* 우측 상단 로그인 / 회원가입 버튼 */}

            {currentUser ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowMySettingsModal(true)}
                  className="cursor-pointer hover:scale-105 transition-transform"
                >
                  <AvatarRenderer
                    gender={myAvatar.gender || 'female'}
                    hair={myAvatar.hair}
                    outfit={myAvatar.outfit}
                    accessory={myAvatar.accessory}
                    size="sm"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentUser(null)}
                  className="p-1 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-600"
                  title="로그아웃"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="px-3 py-1.5 rounded-2xl bg-[#6B2896] hover:bg-[#521c75] text-white text-[11px] font-black flex items-center gap-1 cursor-pointer shadow-xs transition-colors"
              >
                <LogIn className="w-3 h-3" /> 로그인
              </button>
            )}
          </div>
        </header>

        {/* 탭별 본문 */}
        <main className="flex-1 p-4 pb-24 space-y-5 overflow-y-auto">
          {/* 1. 홈 피드 (모임 피드 + 하단 인기글 + 디지털 스토어) */}
          {activeTab === 'home' && (
            <HomeFeed
              selectedDistrict={selectedDistrict}
              selectedPeople={selectedPeople}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              rooms={rooms}
              posts={posts}
              onSelectRoomDetail={setSelectedRoomDetail}
              onEnterRoom={enterRoom}
              onOpenCreateModal={() => setShowCreateModal(true)}
              onSelectPostDetail={(post) => {
                setSelectedPostDetail(post);
                setActiveTab('board');
              }}
              onGoToBoardTab={() => setActiveTab('board')}
              onOpenPartnerInquiry={() => setShowPartnerInquiry(true)}
              onOpenDigitalStore={() => setActiveTab('avatar')}
            />
          )}

          {/* 2. 인스타형 피드 탭 (세로 슬라이드 피드) */}
          {activeTab === 'feed' && (
            <FeedTab
              feeds={feeds}
              setFeeds={setFeeds}
              myAvatar={myAvatar}
              selectedDistrict={selectedDistrict}
              onSendLetterTo={() => setActiveTab('chat')}
            />
          )}

          {/* 3. 동네이야기 게시판 탭 (사진첨부 & 레시피/여행기) */}
          {activeTab === 'board' && (
            <CommunityBoard
              posts={posts}
              setPosts={setPosts}
              myAvatar={myAvatar}
              selectedDistrict={selectedDistrict}
              externalSelectedPost={selectedPostDetail}
              onCloseExternalPost={setSelectedPostDetail}
            />
          )}

          {/* 4. 채팅 & 쪽지 탭 (우측상단 쪽지함) */}
          {activeTab === 'chat' && (
            <ChatTab
              myAvatar={myAvatar}
              selectedDistrict={selectedDistrict}
            />
          )}

          {/* 5. 디지털 스튜디오 & Polar 공식 스토어 */}
          {activeTab === 'avatar' && (
            <AvatarStore
              myAvatar={myAvatar}
              setMyAvatar={setMyAvatar}
              onCheckoutSuccess={verifyCheckout}
            />
          )}
        </main>

        {/* Polar 결제 결과 확인 모달 */}
        {checkoutResult && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            onMouseDown={(e) => e.target === e.currentTarget && setCheckoutResult(null)}
          >
            <div className="w-full max-w-[380px] bg-white rounded-3xl p-5 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
                <h3 className="font-black text-sm text-stone-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#008A56]" />
                  Polar 결제 상태 확인
                </h3>
                <button
                  type="button"
                  onClick={() => setCheckoutResult(null)}
                  className="p-1 rounded-full hover:bg-stone-100 cursor-pointer"
                >
                  <X className="w-4 h-4 text-stone-400" />
                </button>
              </div>
              {checkoutResult.loading ? (
                <p className="text-xs text-stone-600 py-4 text-center">Polar 주문 상태를 확인하고 있습니다…</p>
              ) : checkoutResult.error ? (
                <p className="text-xs text-rose-700 bg-rose-50 p-3 rounded-2xl">{checkoutResult.error}</p>
              ) : (
                <div className="space-y-2 text-xs text-stone-700">
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold">
                    결제 상태: {checkoutResult.status || '확인됨'}
                    {checkoutResult.productName ? ` · ${checkoutResult.productName}` : ''}
                  </div>
                  <p className="text-[11px] text-stone-500 leading-relaxed">
                    주문 ID: <span className="font-mono">{checkoutResult.id}</span>
                    <br />
                    영수증 및 디지털 다운로드 링크는 결제 시 입력하신 이메일로 Polar가 자동 발송합니다.
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={() => setCheckoutResult(null)}
                className="w-full py-2.5 rounded-2xl bg-[#6B2896] text-white text-xs font-black cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        )}

        <footer className="border-t border-purple-100 bg-white px-4 py-4 pb-24 text-center text-[10px] leading-relaxed text-stone-500">
          <nav aria-label="사이트 정보" className="flex flex-wrap justify-center gap-x-3 gap-y-1.5">
            <a className="hover:text-[#6B2896] hover:underline" href="/">사이트 홈</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/guides/">생활 가이드</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/faq">자주 묻는 질문</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/about">서비스 소개</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/contact">문의</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/community-guidelines">커뮤니티 운영 원칙</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/privacy">개인정보처리방침</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/terms">이용약관</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/refund">환불 정책</a>
            <a className="hover:text-[#6B2896] hover:underline" href="/acceptable-use">Polar AUP 준수</a>
          </nav>
          <p className="mt-2">
            © 2026 동네 워밍업 · 만 {POLAR_CONFIG.minimumAge}세 이상 전용 · Merchant of Record: {POLAR_CONFIG.merchantOfRecord}
          </p>
          <p className="mt-0.5">
            지원 문의:{' '}
            <a className="text-[#6B2896] underline" href={`mailto:${POLAR_CONFIG.supportEmail}`}>
              {POLAR_CONFIG.supportEmail}
            </a>
          </p>
        </footer>

        {/* 로그인 / 회원가입 모달 (구글, 카톡, 이메일) */}
        {showAuthModal && (
          <AuthModal
            isOpen={showAuthModal}
            onClose={() => setShowAuthModal(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {showPartnerInquiry && (
          <PartnerInquiryModal onClose={() => setShowPartnerInquiry(false)} />
        )}

        {/* 만남의 암호 모달 */}
        {showCatchphraseModal && (
          <CatchphraseModal
            isOpen={showCatchphraseModal}
            onClose={() => setShowCatchphraseModal(false)}
          />
        )}

        {/* 모임 상세 모달 */}
        {selectedRoomDetail && (
          <RoomDetailModal
            room={selectedRoomDetail}
            onClose={() => setSelectedRoomDetail(null)}
            onEnter={enterRoom}
          />
        )}

        {/* 방 개설 모달 */}
        {showCreateModal && (
          <CreateRoomModal
            selectedDistrict={selectedDistrict}
            onClose={() => setShowCreateModal(false)}
            onCreate={handleCreateRoom}
          />
        )}

        {/* 마이 설정 모달 */}
        {showMySettingsModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center">
            <div className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 space-y-4 shadow-2xl animate-in slide-in-from-bottom">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h3 className="font-bold text-base text-stone-900">내 계정 & 마이 설정</h3>
                <button
                  type="button"
                  onClick={() => setShowMySettingsModal(false)}
                  className="p-1 rounded-full hover:bg-stone-100 cursor-pointer"
                >
                  <X className="w-5 h-5 text-stone-400" />
                </button>
              </div>

              <MySettings
                selectedCity={selectedCity}
                selectedDistrict={selectedDistrict}
                selectedPeople={selectedPeople}
                onResetOnboarding={() => {
                  setShowMySettingsModal(false);
                  setObStep(1);
                  setShowWelcome(true);
                  setShowOnboarding(true);
                }}
              />
            </div>
          </div>
        )}

        {/* CU BI 스타일 하단 네비게이션: 퍼플 메인 액센트 & 볼드 아이콘 */}
        <nav className="fixed bottom-0 w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-purple-100 grid grid-cols-6 py-2.5 z-30 shadow-lg">
          {/* 1. 홈 */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center py-0.5 text-[10px] font-black cursor-pointer transition-colors ${
              activeTab === 'home' ? 'text-[#6B2896]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Home className="w-4 h-4 mb-0.5" /> 홈
          </button>

          {/* 2. 피드 */}
          <button
            type="button"
            onClick={() => setActiveTab('feed')}
            className={`flex flex-col items-center py-0.5 text-[10px] font-black cursor-pointer transition-colors ${
              activeTab === 'feed' ? 'text-[#6B2896]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Compass className="w-4 h-4 mb-0.5" /> 피드
          </button>

          {/* 3. 라이브룸 (CU 라임 그린 플로팅 강조) */}
          <button
            type="button"
            onClick={() => enterRoom(activeRoom)}
            className="flex flex-col items-center py-0.5 text-[10px] font-black text-[#008A56] hover:text-[#6B2896] cursor-pointer transition-colors"
          >
            <div className="w-5 h-5 rounded-full bg-[#00D084]/20 flex items-center justify-center mb-0.5">
              <Mic className="w-3.5 h-3.5 text-[#008A56]" />
            </div>
            라이브룸
          </button>

          {/* 4. 게시판 */}
          <button
            type="button"
            onClick={() => setActiveTab('board')}
            className={`flex flex-col items-center py-0.5 text-[10px] font-black cursor-pointer transition-colors ${
              activeTab === 'board' ? 'text-[#6B2896]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <BookOpen className="w-4 h-4 mb-0.5" /> 게시판
          </button>

          {/* 5. 채팅·쪽지 */}
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center py-0.5 text-[10px] font-black cursor-pointer transition-colors ${
              activeTab === 'chat' ? 'text-[#6B2896]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <MessageCircle className="w-4 h-4 mb-0.5" /> 채팅·쪽지
          </button>

          {/* 6. 스토어 & 아바타 */}
          <button
            type="button"
            onClick={() => setActiveTab('avatar')}
            className={`flex flex-col items-center py-0.5 text-[10px] font-black cursor-pointer transition-colors ${
              activeTab === 'avatar' ? 'text-[#6B2896]' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Sparkles className="w-4 h-4 mb-0.5" /> 스토어
          </button>
        </nav>
      </div>
    </div>
  );
}
