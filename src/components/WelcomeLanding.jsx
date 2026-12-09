import React from 'react';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import AvatarRenderer from './AvatarRenderer';

export default function WelcomeLanding({ onStart, onSkip }) {
  return (
    <main className="welcome-screen min-h-screen flex justify-center overflow-hidden bg-[#160d22] font-sans text-white">
      <div className="relative flex min-h-screen w-full max-w-[480px] flex-col px-5 pb-6 pt-6 sm:px-7">
        <div className="pointer-events-none absolute -left-28 top-20 h-64 w-64 rounded-full bg-[#6B2896]/45 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-[#00D084]/15 blur-3xl" />

        <header className="relative z-10 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 text-sm font-black tracking-tight text-white no-underline">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-xl">🌱</span>
            동네 워밍업
          </a>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.16em] text-emerald-200">
            AVATAR SOCIAL
          </span>
        </header>

        <section className="relative z-10 flex flex-1 flex-col justify-center py-7">
          <div className="mb-5 flex items-center gap-1.5 text-[10px] font-bold text-emerald-200">
            <Sparkles className="h-3.5 w-3.5" />
            얼굴보다 아바타가 먼저 인사하는 동네 소셜
          </div>

          <h1 className="max-w-[420px] text-[2.5rem] font-black leading-[1.12] tracking-tight sm:text-5xl">
            동네 모임,
            <br />
            <span className="text-[#75e9bd]">아바타로 먼저</span>
            <br />
            가볍게 시작해요.
          </h1>
          <p className="mt-4 max-w-[370px] text-sm leading-7 text-white/65">
            바로 얼굴을 마주하는 대신, 내 아바타로 먼저 인사하고
            <br className="hidden sm:block" />
            마음이 편해지면 동네의 작은 활동으로 이어가요.
          </p>

          <div className="welcome-stage relative mt-8 h-[250px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#35224a] via-[#281b39] to-[#1e182a] shadow-2xl sm:h-[280px]">
            <div className="absolute inset-x-0 bottom-0 h-[38%] border-t border-white/10 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[9px] font-bold tracking-wide text-white/55">
              아바타 미니룸 · 대화 미리보기
            </div>

            <div className="welcome-bubble welcome-bubble-left absolute left-3 top-[58px] z-10 max-w-[172px] rounded-2xl rounded-bl-md border border-white/10 bg-white px-3 py-2 text-[10px] font-bold leading-relaxed text-[#372347] shadow-lg sm:left-7 sm:text-[11px]">
              처음인데… 산책 모임 같이 가도 될까요?
            </div>
            <div className="welcome-bubble welcome-bubble-right absolute right-3 top-[105px] z-10 max-w-[160px] rounded-2xl rounded-br-md bg-[#b9f4d7] px-3 py-2 text-[10px] font-bold leading-relaxed text-[#174c38] shadow-lg sm:right-7 sm:text-[11px]">
              좋아요! 여기서 먼저 인사해요 👋
            </div>

            <div className="welcome-avatar welcome-avatar-left absolute bottom-5 left-[22%] z-10 flex flex-col items-center sm:left-[27%]">
              <AvatarRenderer gender="female" hair="long-wave" outfit="dress-pink" accessory="coffee" effect="sparkle" size="lg" facing="right" isWalking walkingStep={1} />
              <span className="mt-1 rounded-full border border-white/10 bg-black/45 px-2 py-0.5 text-[9px] font-bold text-white/85">내 아바타</span>
            </div>
            <div className="welcome-avatar welcome-avatar-right absolute bottom-5 right-[20%] z-10 flex flex-col items-center sm:right-[25%]">
              <AvatarRenderer gender="male" hair="dandy" outfit="running-blue" accessory="cap" size="lg" facing="left" isWalking walkingStep={0} />
              <span className="mt-1 rounded-full border border-white/10 bg-black/45 px-2 py-0.5 text-[9px] font-bold text-white/85">이웃 아바타</span>
            </div>

            <div className="absolute bottom-[19%] left-[15%] h-2 w-2 rounded-full bg-emerald-200/80 blur-[1px]" />
            <div className="absolute bottom-[30%] right-[14%] h-1.5 w-1.5 rounded-full bg-purple-200/80" />
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 text-[9px] font-semibold text-white/40">
              <MapPin className="h-3 w-3" /> 동네에서 만날 준비 중
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              ['01', '취향 고르기'],
              ['02', '아바타로 인사'],
              ['03', '동네 활동 찾기'],
            ].map(([number, label]) => (
              <div key={number} className="rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-2.5">
                <span className="block text-[9px] font-black tracking-widest text-emerald-200">{number}</span>
                <span className="mt-1 block text-[10px] font-bold text-white/75">{label}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onStart}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00D084] px-5 py-4 text-sm font-black text-[#123a2b] shadow-[0_12px_40px_rgba(0,208,132,.2)] transition hover:bg-[#20e39b] active:scale-[.99]"
          >
            내 아바타로 시작하기 <ArrowRight className="h-4 w-4" />
          </button>
          <button type="button" onClick={onSkip} className="mt-3 w-full py-2 text-xs font-bold text-white/50 transition hover:text-white/85">
            먼저 앱 둘러보기
          </button>
          <p className="mt-3 text-center text-[9px] leading-relaxed text-white/35">
            다음 화면에서 활동 취향과 지역을 간단히 선택해요.
          </p>
        </section>

        <footer className="relative z-10 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[9px] text-white/40">
          <a className="text-inherit" href="/privacy">개인정보처리방침</a>
          <a className="text-inherit" href="/terms">이용약관</a>
          <a className="text-inherit" href="/refund">환불 정책</a>
          <a className="text-inherit" href="/acceptable-use">Polar AUP 준수</a>
          <a className="text-inherit" href="/guides/">생활 가이드</a>
        </footer>
      </div>
    </main>
  );
}
