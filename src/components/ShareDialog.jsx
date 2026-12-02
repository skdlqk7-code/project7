import React, { useState } from 'react';
import { Check, Copy, Link, MessageCircle, Send, Share2, UsersRound, X } from 'lucide-react';

const SITE_URL = 'https://project7-5ve.pages.dev/';

export default function ShareDialog({ title = '동네 워밍업', text = '아바타로 이웃과 인사하고 동네 모임을 둘러봐요!', url = SITE_URL, onClose }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = url.startsWith('http') ? url : new URL(url, SITE_URL).href;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(`${text} ${shareUrl}`);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input = document.createElement('textarea');
      input.value = shareUrl;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const nativeShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({ title, text, url: shareUrl });
    } catch (error) {
      if (error.name !== 'AbortError') await copyLink();
    }
  };

  const channels = [
    { label: 'X', href: `https://twitter.com/intent/tweet?text=${encodedText}`, icon: X, color: 'bg-stone-900 text-white' },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, icon: UsersRound, color: 'bg-blue-600 text-white' },
    { label: 'LINE', href: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`, icon: MessageCircle, color: 'bg-green-500 text-white' },
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodedText}`, icon: Send, color: 'bg-emerald-600 text-white' },
  ];

  return (
    <div className="fixed inset-0 z-[70] bg-black/45 backdrop-blur-sm flex items-end justify-center" onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="share-title" onClick={(event) => event.stopPropagation()} className="w-full max-w-[430px] rounded-t-3xl bg-white p-5 pb-8 shadow-2xl animate-in slide-in-from-bottom">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="share-title" className="text-lg font-black text-stone-900">친구에게 공유하기</h2>
            <p className="mt-1 text-xs text-stone-500">마음에 드는 이웃 소식을 함께 나눠보세요.</p>
          </div>
          <button type="button" aria-label="공유 창 닫기" onClick={onClose} className="rounded-full p-2 text-stone-500 hover:bg-stone-100"><X className="h-5 w-5" /></button>
        </div>
        {typeof navigator !== 'undefined' && navigator.share && (
          <button type="button" onClick={nativeShare} className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2896] py-3 font-bold text-white hover:bg-[#521c75]"><Share2 className="h-4 w-4" /> 더 많은 앱으로 공유</button>
        )}
        <div className="mt-5 grid grid-cols-4 gap-2">
          {channels.map(({ label, href, icon: Icon, color }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" onClick={onClose} className="flex flex-col items-center gap-2 rounded-2xl py-3 text-[11px] font-semibold text-stone-700 hover:bg-stone-50">
              <span className={`flex h-11 w-11 items-center justify-center rounded-full ${color}`}><Icon className="h-5 w-5" /></span>{label}
            </a>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-stone-100 p-2 pl-3">
          <Link className="h-4 w-4 shrink-0 text-stone-500" />
          <span className="min-w-0 flex-1 truncate text-xs text-stone-600">{shareUrl}</span>
          <button type="button" onClick={copyLink} className="flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#6B2896] shadow-sm">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}{copied ? '복사됨' : '링크 복사'}
          </button>
        </div>
      </section>
    </div>
  );
}
