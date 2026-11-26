import React, { useState } from 'react';
import { CheckCircle2, Handshake, LoaderCircle, Send, X } from 'lucide-react';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjywlzge';

const fieldClassName = 'w-full rounded-2xl border border-stone-200 bg-stone-50 px-3.5 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-[#6B2896]/50 focus:bg-white focus:ring-2 focus:ring-[#6B2896]/10';

export default function PartnerInquiryModal({ onClose }) {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Form submission failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#1b1024]/65 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="partner-inquiry-title"
        className="max-h-[94vh] w-full max-w-[480px] overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]"
      >
        <div className="relative overflow-hidden rounded-t-[2rem] bg-gradient-to-br from-[#6B2896] via-[#57217b] to-[#35134d] px-5 pb-6 pt-5 text-white sm:rounded-t-[2rem]">
          <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-[#00D084]/20 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.16em] text-emerald-100">
              <Handshake className="h-3.5 w-3.5" /> Local Partnership
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative mt-5">
            <h2 id="partner-inquiry-title" className="text-xl font-black tracking-tight">
              동네의 좋은 연결,<br />함께 만들어요
            </h2>
            <p className="mt-2 max-w-[330px] text-xs leading-relaxed text-purple-100">
              브랜드 협업, 지역 이벤트, 콘텐츠 제안을 들려주세요. 따뜻한 동네 연결을 함께 만들게요.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5">
          <input type="hidden" name="_subject" value="동네 워밍업 제휴 문의" />
          <input type="hidden" name="source" value="Project 7 제휴 문의 폼" />
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div>
            <label htmlFor="partner-type" className="mb-1.5 block text-xs font-bold text-stone-700">어떤 제휴를 생각하고 계세요?</label>
            <select id="partner-type" name="inquiry_type" required defaultValue="" className={fieldClassName}>
              <option value="" disabled>제휴 유형을 선택해 주세요</option>
              <option value="브랜드·제품 협업">브랜드·제품 협업</option>
              <option value="동네 이벤트·공간">동네 이벤트·공간</option>
              <option value="콘텐츠·광고 제안">콘텐츠·광고 제안</option>
              <option value="기타">기타 제안</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-organization" className="mb-1.5 block text-xs font-bold text-stone-700">브랜드·회사명</label>
              <input id="partner-organization" name="organization" required maxLength={120} className={fieldClassName} placeholder="예: 동네상점" />
            </div>
            <div>
              <label htmlFor="partner-name" className="mb-1.5 block text-xs font-bold text-stone-700">담당자명</label>
              <input id="partner-name" name="name" required maxLength={80} className={fieldClassName} placeholder="성함을 입력해 주세요" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="partner-email" className="mb-1.5 block text-xs font-bold text-stone-700">회신 이메일</label>
              <input id="partner-email" type="email" name="email" required maxLength={254} className={fieldClassName} placeholder="hello@example.com" />
            </div>
            <div>
              <label htmlFor="partner-website" className="mb-1.5 block text-xs font-bold text-stone-700">웹사이트 <span className="font-normal text-stone-400">선택</span></label>
              <input id="partner-website" type="url" name="website" className={fieldClassName} placeholder="https://" />
            </div>
          </div>

          <div>
            <label htmlFor="partner-message" className="mb-1.5 block text-xs font-bold text-stone-700">제안 내용을 알려주세요</label>
            <textarea
              id="partner-message"
              name="message"
              required
              minLength={10}
              maxLength={4000}
              rows={5}
              className={`${fieldClassName} resize-y leading-relaxed`}
              placeholder="함께하고 싶은 방식이나 일정, 기대하시는 내용을 편하게 적어주세요."
            />
          </div>

          {status === 'success' && (
            <div role="status" className="flex items-start gap-2 rounded-2xl bg-emerald-50 px-3.5 py-3 text-xs font-semibold leading-relaxed text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              문의가 잘 전달됐어요. 보내주셔서 감사합니다!
            </div>
          )}
          {status === 'error' && (
            <p role="alert" className="rounded-2xl bg-rose-50 px-3.5 py-3 text-xs leading-relaxed text-rose-700">
              전송에 실패했어요. 잠시 후 다시 시도해 주세요.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2896] px-4 py-3.5 text-sm font-extrabold text-white shadow-md shadow-purple-900/10 transition hover:bg-[#521c75] disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'sending' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {status === 'sending' ? '문의 보내는 중…' : '제휴 문의 보내기'}
          </button>
          <p className="text-center text-[10px] leading-relaxed text-stone-400">보내주신 내용을 확인한 뒤 입력하신 이메일로 답변드릴게요.</p>
        </form>
      </section>
    </div>
  );
}
