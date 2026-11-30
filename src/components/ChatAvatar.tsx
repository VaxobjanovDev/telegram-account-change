import React from 'react'
import { AvatarKind } from '../data/accounts'

interface ChatAvatarProps {
  kind: AvatarKind
  size?: number
  className?: string
}

export const ChatAvatar: React.FC<ChatAvatarProps> = ({ kind, size = 50, className = '' }) => {
  const style: React.CSSProperties = {
    width: size,
    height: size,
    minWidth: size,
    minHeight: size,
  }

  switch (kind) {
    case 'acc-personal':
      return (
        <div
          style={style}
          className={`relative rounded-full overflow-hidden flex items-center justify-center bg-[#040711] shadow-inner ${className}`}
        >
          <img
            src="/personal-avatar.jpg"
            alt="G'avsiddin"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      )

    case 'acc-work':
      return (
        <div
          style={style}
          className={`relative rounded-full overflow-hidden flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <defs>
              <linearGradient id="workGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="55%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#workGrad)" />
            <circle cx="48" cy="16" r="16" fill="#ffffff" opacity="0.14" />
            <path
              d="M21 23 L26.5 41 L32 28 L37.5 41 L43 23"
              stroke="#ffffff"
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      )

    case 'acc-media':
      return (
        <div
          style={style}
          className={`relative rounded-full overflow-hidden flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <defs>
              <linearGradient id="mediaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#mediaGrad)" />
            <circle cx="18" cy="18" r="14" fill="#ffffff" opacity="0.16" />
            <path d="M26 21 L45 32 L26 43 Z" fill="#ffffff" strokeLinejoin="round" />
          </svg>
        </div>
      )

    case 'archived':
      return (
        <div
          style={style}
          className={`rounded-full bg-[#92A1A8] flex items-center justify-center text-white ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-[54%] h-[54%]" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6.5C3 5.67 3.67 5 4.5 5h15c.83 0 1.5.67 1.5 1.5v1.8c0 .4-.32.7-.7.7H3.7c-.38 0-.7-.3-.7-.7V6.5z" fill="currentColor" stroke="none" />
            <path d="M4.5 9h15v8.5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V9z" fill="currentColor" stroke="none" opacity="0.92" />
            <path d="M12 11.5v5m0 0-2-2m2 2 2-2" stroke="#92A1A8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )

    case 'saved':
      return (
        <div
          style={style}
          className={`rounded-full bg-gradient-to-br from-[#5BD87C] to-[#34B861] flex items-center justify-center text-white ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-[46%] h-[46%]" fill="currentColor">
            <path d="M6.5 4.2A1.7 1.7 0 0 1 8.2 2.5h7.6a1.7 1.7 0 0 1 1.7 1.7v16.1a.6.6 0 0 1-.96.48L12 17.3l-4.54 3.48a.6.6 0 0 1-.96-.48V4.2z" />
          </svg>
        </div>
      )

    case 'maya-lin':
      return (
        <div
          style={style}
          className={`rounded-full overflow-hidden flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <defs>
              <linearGradient id="mayaBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#mayaBg)" />
            <circle cx="32" cy="25" r="10.5" fill="#7c2d12" />
            <circle cx="32" cy="27" r="9.5" fill="#fed7aa" />
            <path d="M21 25 C22 15, 42 15, 43 25 C39 21, 25 21, 21 25 Z" fill="#1e293b" />
            <path d="M14 64 C16 46, 48 46, 50 64 Z" fill="#0f766e" />
          </svg>
        </div>
      )

    case 'design-hub':
      return (
        <div
          style={style}
          className={`rounded-full bg-[#0F172A] flex items-center justify-center border border-white/10 ${className}`}
        >
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <circle cx="32" cy="32" r="25" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="115 24" />
            <text x="32" y="38" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="sans-serif">
              PD
            </text>
          </svg>
        </div>
      )

    case 'cinema-chat':
      return (
        <div
          style={style}
          className={`rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 flex items-center justify-center text-xl ${className}`}
        >
          🍿
        </div>
      )

    case 'hiking-club':
      return (
        <div
          style={style}
          className={`rounded-full bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 64 64" className="w-[70%] h-[70%]" fill="none">
            <path d="M10 48 L26 20 L38 38 L44 29 L54 48 Z" fill="#ecfdf5" opacity="0.92" />
            <circle cx="45" cy="18" r="5" fill="#fde047" />
          </svg>
        </div>
      )

    case 'pixel-craft':
      return (
        <div
          style={style}
          className={`rounded-full bg-gradient-to-br from-violet-600 to-indigo-800 flex items-center justify-center border border-white/15 ${className}`}
        >
          <div className="text-center leading-none">
            <div className="text-[11px] font-extrabold text-white tracking-tight">PX</div>
            <div className="text-[5.5px] font-semibold text-indigo-200 tracking-wider mt-0.5">CRAFT</div>
          </div>
        </div>
      )

    case 'city-cyclists':
      return (
        <div
          style={style}
          className={`rounded-full bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center ${className}`}
        >
          <span className="text-white font-black text-xs tracking-wider">CC</span>
        </div>
      )

    case 'desk-setups':
      return (
        <div
          style={style}
          className={`rounded-full bg-[#18181B] border border-amber-400/30 flex items-center justify-center ${className}`}
        >
          <span className="text-amber-300 font-bold text-xs tracking-wider">DS</span>
        </div>
      )

    case 'tg-design':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm ${className}`}>
          <svg viewBox="0 0 24 24" className="w-[54%] h-[54%]" fill="currentColor">
            <path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
          </svg>
        </div>
      )

    case 'frontend':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-bold text-sm ${className}`}>
          FE
        </div>
      )

    case 'product-core':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm ${className}`}>
          CP
        </div>
      )

    case 'figma':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm ${className}`}>
          FG
        </div>
      )

    case 'client':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm ${className}`}>
          PR
        </div>
      )

    case 'ux-notes':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center text-white font-bold text-sm ${className}`}>
          UX
        </div>
      )

    case 'film-club':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 flex items-center justify-center text-lg ${className}`}>
          🎬
        </div>
      )

    case 'tech-daily':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-white font-bold text-xs ${className}`}>
          TECH
        </div>
      )

    case 'motion':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center text-white font-bold text-xs ${className}`}>
          FX
        </div>
      )

    case 'indie-vault':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-red-600 to-rose-800 flex items-center justify-center text-white font-black text-xs ${className}`}>
          IV
        </div>
      )

    case 'music-fx':
      return (
        <div style={style} className={`rounded-full bg-gradient-to-br from-violet-500 to-indigo-700 flex items-center justify-center text-white font-bold text-sm ${className}`}>
          ♪
        </div>
      )
  }
}
