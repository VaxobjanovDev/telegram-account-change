import React from 'react'
import { Img, staticFile } from 'remotion'
import { AvatarKind } from './accounts'

type VideoAvatarProps = {
  readonly kind: AvatarKind
  readonly size: number
}

export const VideoAvatar: React.FC<VideoAvatarProps> = ({ kind, size }) => {
  const base: React.CSSProperties = {
    width: size,
    height: size,
    minWidth: size,
    minHeight: size,
    borderRadius: '9999px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }

  switch (kind) {
    case 'acc-personal':
      return (
        <div style={{ ...base, backgroundColor: '#040711' }}>
          <Img
            src={staticFile('personal-avatar.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      )

    case 'acc-work':
      return (
        <div style={base}>
          <svg viewBox="0 0 64 64" width={size} height={size}>
            <defs>
              <linearGradient id="vWorkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="55%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#vWorkGrad)" />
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
        <div style={base}>
          <svg viewBox="0 0 64 64" width={size} height={size}>
            <defs>
              <linearGradient id="vMediaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#vMediaGrad)" />
            <circle cx="18" cy="18" r="14" fill="#ffffff" opacity="0.16" />
            <path d="M26 21 L45 32 L26 43 Z" fill="#ffffff" strokeLinejoin="round" />
          </svg>
        </div>
      )

    case 'archived':
      return (
        <div style={{ ...base, backgroundColor: '#92A1A8', color: '#FFFFFF' }}>
          <svg viewBox="0 0 24 24" width={size * 0.54} height={size * 0.54} fill="none">
            <path d="M3 6.5C3 5.67 3.67 5 4.5 5h15c.83 0 1.5.67 1.5 1.5v1.8c0 .4-.32.7-.7.7H3.7c-.38 0-.7-.3-.7-.7V6.5z" fill="currentColor" />
            <path d="M4.5 9h15v8.5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V9z" fill="currentColor" opacity="0.92" />
            <path d="M12 11.5v5m0 0-2-2m2 2 2-2" stroke="#92A1A8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )

    case 'saved':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #5BD87C 0%, #34B861 100%)',
            color: '#FFFFFF',
          }}
        >
          <svg viewBox="0 0 24 24" width={size * 0.46} height={size * 0.46} fill="currentColor">
            <path d="M6.5 4.2A1.7 1.7 0 0 1 8.2 2.5h7.6a1.7 1.7 0 0 1 1.7 1.7v16.1a.6.6 0 0 1-.96.48L12 17.3l-4.54 3.48a.6.6 0 0 1-.96-.48V4.2z" />
          </svg>
        </div>
      )

    case 'maya-lin':
      return (
        <div style={base}>
          <svg viewBox="0 0 64 64" width={size} height={size}>
            <defs>
              <linearGradient id="vMayaBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#vMayaBg)" />
            <circle cx="32" cy="25" r="10.5" fill="#7c2d12" />
            <circle cx="32" cy="27" r="9.5" fill="#fed7aa" />
            <path d="M21 25 C22 15, 42 15, 43 25 C39 21, 25 21, 21 25 Z" fill="#1e293b" />
            <path d="M14 64 C16 46, 48 46, 50 64 Z" fill="#0f766e" />
          </svg>
        </div>
      )

    case 'design-hub':
      return (
        <div style={{ ...base, backgroundColor: '#0F172A' }}>
          <svg viewBox="0 0 64 64" width={size} height={size}>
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
          style={{
            ...base,
            background: 'linear-gradient(135deg, #fcd34d 0%, #eab308 100%)',
            fontSize: size * 0.44,
          }}
        >
          🍿
        </div>
      )

    case 'hiking-club':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #059669 0%, #115e59 100%)',
          }}
        >
          <svg viewBox="0 0 64 64" width={size * 0.7} height={size * 0.7} fill="none">
            <path d="M10 48 L26 20 L38 38 L44 29 L54 48 Z" fill="#ecfdf5" opacity="0.92" />
            <circle cx="45" cy="18" r="5" fill="#fde047" />
          </svg>
        </div>
      )

    case 'pixel-craft':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #7c3aed 0%, #3730a3 100%)',
            flexDirection: 'column',
            color: '#FFFFFF',
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 800, lineHeight: 1 }}>PX</span>
          <span style={{ fontSize: 5.5, fontWeight: 600, color: '#c7d2fe', marginTop: 2, letterSpacing: '0.06em' }}>
            CRAFT
          </span>
        </div>
      )

    case 'city-cyclists':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #0ea5e9 0%, #1d4ed8 100%)',
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: 900,
          }}
        >
          CC
        </div>
      )

    case 'desk-setups':
      return (
        <div
          style={{
            ...base,
            backgroundColor: '#18181B',
            border: '1px solid rgba(251, 191, 36, 0.3)',
            color: '#fcd34d',
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          DS
        </div>
      )

    case 'tg-design':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)',
            color: '#FFFFFF',
          }}
        >
          <svg viewBox="0 0 24 24" width={size * 0.54} height={size * 0.54} fill="currentColor">
            <path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
          </svg>
        </div>
      )

    case 'frontend':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #34d399 0%, #0d9488 100%)',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          FE
        </div>
      )

    case 'product-core':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #6366f1 0%, #9333ea 100%)',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          CP
        </div>
      )

    case 'figma':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #f43f5e 0%, #f97316 100%)',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          FG
        </div>
      )

    case 'client':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          PR
        </div>
      )

    case 'ux-notes':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #64748b 0%, #334155 100%)',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          UX
        </div>
      )

    case 'film-club':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #fcd34d 0%, #eab308 100%)',
            fontSize: size * 0.42,
          }}
        >
          🎬
        </div>
      )

    case 'tech-daily':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #06b6d4 0%, #1d4ed8 100%)',
            color: '#FFFFFF',
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          TECH
        </div>
      )

    case 'motion':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #d946ef 0%, #db2777 100%)',
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          FX
        </div>
      )

    case 'indie-vault':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #dc2626 0%, #9f1239 100%)',
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: 900,
          }}
        >
          IV
        </div>
      )

    case 'music-fx':
      return (
        <div
          style={{
            ...base,
            background: 'linear-gradient(135deg, #8b5cf6 0%, #4338ca 100%)',
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: 700,
          }}
        >
          ♪
        </div>
      )
  }
}
