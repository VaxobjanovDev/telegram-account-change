import React, { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TelegramAccount } from '../data/accounts'
import { ChatAvatar } from './ChatAvatar'

export type NavTab = 'chats' | 'contacts' | 'settings' | 'profile'

interface FloatingNavBarProps {
  dark: boolean
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  showLabels: boolean
  accounts: TelegramAccount[]
  accountIndex: number
  onSwitchAccount: (direction: 'up' | 'down') => void
  /** Driven externally by Demo Mode during automated video choreography */
  demoDragY?: number
  demoPressingAvatar?: boolean
  justSwitchedAt?: number
  onUserInteraction?: () => void
}

export const FloatingNavBar: React.FC<FloatingNavBarProps> = ({
  dark,
  activeTab,
  onSelectTab,
  showLabels,
  accounts,
  accountIndex,
  onSwitchAccount,
  demoDragY = 0,
  demoPressingAvatar = false,
  justSwitchedAt = 0,
  onUserInteraction,
}) => {
  const [pointerDragY, setPointerDragY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const pointerStartYRef = useRef<number | null>(null)
  const pointerIdRef = useRef<number | null>(null)
  const wheelLockRef = useRef<number>(0)

  const currentAccount = accounts[accountIndex]
  const nextAccount = accounts[(accountIndex + 1) % accounts.length]
  const prevAccount = accounts[(accountIndex - 1 + accounts.length) % accounts.length]

  // Effective vertical displacement combines manual pointer drag or automated demo cursor drag
  const activeDragY = isDragging ? pointerDragY : demoDragY
  const clampedDrag = Math.max(-46, Math.min(46, activeDragY))
  const isSwiping = isDragging || Math.abs(demoDragY) > 1.5 || demoPressingAvatar
  const showRecentlySwitchedPill = Date.now() - justSwitchedAt < 1700

  // Preview target account when dragging past 15px threshold
  const previewAccount =
    clampedDrag <= -15 ? nextAccount : clampedDrag >= 15 ? prevAccount : currentAccount
  const previewIndex = accounts.findIndex((a) => a.id === previewAccount.id)

  const handleAvatarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    onUserInteraction?.()
    pointerStartYRef.current = e.clientY
    pointerIdRef.current = e.pointerId
    setIsDragging(true)
    setPointerDragY(0)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleAvatarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerStartYRef.current === null) return
    const dy = e.clientY - pointerStartYRef.current
    // Subtle rubber band resistance beyond ±42px
    const resisted =
      Math.abs(dy) <= 36
        ? dy
        : Math.sign(dy) * (36 + (Math.abs(dy) - 36) * 0.35)
    setPointerDragY(resisted)
  }

  const finishAvatarPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    if (pointerIdRef.current !== null && e.currentTarget.hasPointerCapture(pointerIdRef.current)) {
      e.currentTarget.releasePointerCapture(pointerIdRef.current)
    }
    const dy = pointerDragY
    setIsDragging(false)
    setPointerDragY(0)
    pointerStartYRef.current = null
    pointerIdRef.current = null

    if (dy <= -18) {
      onSwitchAccount('up')
    } else if (dy >= 18) {
      onSwitchAccount('down')
    } else if (Math.abs(dy) < 6) {
      onSelectTab('profile')
    }
  }

  const handleAvatarWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation()
    const now = Date.now()
    if (now - wheelLockRef.current < 340) return
    if (Math.abs(e.deltaY) < 10) return
    wheelLockRef.current = now
    onUserInteraction?.()
    if (e.deltaY > 0) {
      onSwitchAccount('up')
    } else {
      onSwitchAccount('down')
    }
  }

  const activeGreen = dark ? '#34D06E' : '#1BA854'
  const inactiveInk = dark ? '#A4ABB3' : '#4E555E'

  return (
    <div className="relative w-full px-[24px] pb-[18px] pt-1 select-none z-30">
      {/* Floating Liquid Glass Account Preview Pill (Google-style feedback on swipe) */}
      <AnimatePresence>
        {(isSwiping || showRecentlySwitchedPill) && (
          <motion.div
            key="account-preview-pill"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className={`absolute right-[82px] bottom-[calc(100%+6px)] flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full pointer-events-none border backdrop-blur-2xl ${
              dark
                ? 'bg-[#1D2025]/90 border-white/12 text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)]'
                : 'bg-white/92 border-black/[0.06] text-neutral-900 shadow-[0_12px_30px_rgba(0,0,0,0.14)]'
            }`}
          >
            <div className="relative">
              <ChatAvatar kind={previewAccount.avatar} size={26} />
              <span
                className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                style={{
                  backgroundColor: previewAccount.accentHex,
                  borderColor: dark ? '#1D2025' : '#FFFFFF',
                }}
              />
            </div>

            <div className="tg-font leading-tight pr-0.5">
              <div className="text-[11.5px] font-semibold tracking-tight">
                {previewAccount.label}
              </div>
              <div className={`text-[9.5px] ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                {previewAccount.username}
              </div>
            </div>

            {/* Vertical index dots indicating stack position */}
            <div className="flex flex-col gap-[3px] pl-1 border-l border-current/10">
              {accounts.map((acc, idx) => (
                <span
                  key={acc.id}
                  className={`w-[4px] rounded-full transition-all duration-200 ${
                    idx === previewIndex
                      ? 'h-[8px] bg-emerald-500'
                      : `h-[4px] ${dark ? 'bg-white/25' : 'bg-black/20'}`
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Pill Navigation Bar */}
      <motion.div
        initial={false}
        animate={{ height: showLabels ? 60 : 52 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        className={`relative w-full rounded-full grid grid-cols-4 items-center px-[3px] backdrop-blur-2xl border ${
          dark
            ? 'bg-[#1D2024]/88 border-white/[0.09] shadow-[0_10px_30px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.07)]'
            : 'bg-white/88 border-black/[0.05] shadow-[0_10px_30px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]'
        }`}
      >
        {/* Tab 1: Chats */}
        <button
          type="button"
          onClick={() => {
            onUserInteraction?.()
            onSelectTab('chats')
          }}
          className="relative h-full flex flex-col items-center justify-center rounded-full cursor-pointer focus:outline-none"
        >
          {activeTab === 'chats' && (
            <motion.div
              layoutId="tgNavActivePill"
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
              className={`absolute inset-x-0 inset-y-[3px] rounded-full ${
                dark ? 'bg-[#1F3A2B]' : 'bg-[#DCF3E6]'
              }`}
            />
          )}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div
              className={`relative flex items-center justify-center transition-all duration-200 ${
                showLabels ? 'h-[24px]' : 'h-[30px]'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`transition-all duration-200 ${
                  showLabels ? 'w-[24px] h-[24px]' : 'w-[30px] h-[30px]'
                }`}
                style={{ color: activeTab === 'chats' ? activeGreen : inactiveInk }}
              >
                <defs>
                  <mask id="tgChatsBackMask">
                    <rect width="24" height="24" fill="white" />
                    {/* Carve out front bubble + crisp separation channel */}
                    <path
                      d="M9.4 4.2C5.4 4.2 2.2 7.0 2.2 10.5C2.2 12.1 2.9 13.5 4.0 14.6C3.9 15.6 3.5 16.5 2.8 17.3C4.1 17.3 5.5 16.8 6.5 16.1C7.4 16.5 8.4 16.7 9.4 16.7C13.4 16.7 16.6 13.9 16.6 10.5C16.6 7.0 13.4 4.2 9.4 4.2Z"
                      fill="black"
                      stroke="black"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  </mask>
                </defs>
                {/* Secondary overlapping bubble (right & bottom-right crescent + tail) */}
                <path
                  d="M15.6 8.3C12.3 8.3 9.7 10.7 9.7 13.7C9.7 16.7 12.3 19.1 15.6 19.1C16.5 19.1 17.3 18.9 18.1 18.6C18.9 19.1 19.9 19.5 20.9 19.5C20.3 18.9 20.0 18.1 19.9 17.3C20.9 16.3 21.5 15.1 21.5 13.7C21.5 10.7 18.9 8.3 15.6 8.3Z"
                  fill={activeTab === 'chats' ? 'currentColor' : 'none'}
                  stroke={activeTab === 'chats' ? 'none' : 'currentColor'}
                  strokeWidth={activeTab === 'chats' ? 0 : 1.75}
                  strokeLinejoin="round"
                  mask="url(#tgChatsBackMask)"
                />
                {/* Primary bubble (top-left) */}
                <path
                  d="M9.4 4.2C5.4 4.2 2.2 7.0 2.2 10.5C2.2 12.1 2.9 13.5 4.0 14.6C3.9 15.6 3.5 16.5 2.8 17.3C4.1 17.3 5.5 16.8 6.5 16.1C7.4 16.5 8.4 16.7 9.4 16.7C13.4 16.7 16.6 13.9 16.6 10.5C16.6 7.0 13.4 4.2 9.4 4.2Z"
                  fill={activeTab === 'chats' ? 'currentColor' : 'none'}
                  stroke={activeTab === 'chats' ? 'none' : 'currentColor'}
                  strokeWidth={activeTab === 'chats' ? 0 : 1.85}
                  strokeLinejoin="round"
                />
              </svg>
              {/* Subtle unread count pill when labels are removed */}
              {!showLabels && currentAccount.totalUnreadChats > 0 && (
                <motion.span
                  key={currentAccount.id}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="tg-font absolute -top-[3px] -right-[7px] min-w-[16px] h-[16px] px-1 rounded-full bg-[#22B157] text-white text-[9.5px] font-bold flex items-center justify-center shadow-sm"
                >
                  {currentAccount.totalUnreadChats}
                </motion.span>
              )}
            </div>
            <AnimatePresence initial={false}>
              {showLabels && (
                <motion.span
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 2 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.2 }}
                  className="tg-font text-[10.5px] font-semibold leading-none overflow-hidden"
                  style={{ color: activeTab === 'chats' ? activeGreen : inactiveInk }}
                >
                  Chats
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </button>

        {/* Tab 2: Contacts */}
        <button
          type="button"
          onClick={() => {
            onUserInteraction?.()
            onSelectTab('contacts')
          }}
          className="relative h-full flex flex-col items-center justify-center rounded-full cursor-pointer focus:outline-none"
        >
          {activeTab === 'contacts' && (
            <motion.div
              layoutId="tgNavActivePill"
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
              className={`absolute inset-x-0 inset-y-[3px] rounded-full ${
                dark ? 'bg-[#1F3A2B]' : 'bg-[#DCF3E6]'
              }`}
            />
          )}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div
              className={`flex items-center justify-center transition-all duration-200 ${
                showLabels ? 'h-[24px]' : 'h-[30px]'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`transition-all duration-200 ${
                  showLabels ? 'w-[24px] h-[24px]' : 'w-[30px] h-[30px]'
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                style={{ color: activeTab === 'contacts' ? activeGreen : inactiveInk }}
              >
                <circle cx="12" cy="12" r="9.0" />
                <circle cx="12" cy="9.6" r="2.75" />
                <path d="M7.0 18.0c1.15-2.15 2.9-3.2 5.0-3.2s3.85 1.05 5.0 3.2" strokeLinecap="round" />
              </svg>
            </div>
            <AnimatePresence initial={false}>
              {showLabels && (
                <motion.span
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 2 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.2 }}
                  className="tg-font text-[10.5px] font-medium leading-none overflow-hidden"
                  style={{ color: activeTab === 'contacts' ? activeGreen : inactiveInk }}
                >
                  Contacts
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </button>

        {/* Tab 3: Settings */}
        <button
          type="button"
          onClick={() => {
            onUserInteraction?.()
            onSelectTab('settings')
          }}
          className="relative h-full flex flex-col items-center justify-center rounded-full cursor-pointer focus:outline-none"
        >
          {activeTab === 'settings' && (
            <motion.div
              layoutId="tgNavActivePill"
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
              className={`absolute inset-x-0 inset-y-[3px] rounded-full ${
                dark ? 'bg-[#1F3A2B]' : 'bg-[#DCF3E6]'
              }`}
            />
          )}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div
              className={`flex items-center justify-center transition-all duration-200 ${
                showLabels ? 'h-[24px]' : 'h-[30px]'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`transition-all duration-200 ${
                  showLabels ? 'w-[23px] h-[23px]' : 'w-[29px] h-[29px]'
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: activeTab === 'settings' ? activeGreen : inactiveInk }}
              >
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <AnimatePresence initial={false}>
              {showLabels && (
                <motion.span
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 2 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.2 }}
                  className="tg-font text-[10.5px] font-medium leading-none overflow-hidden"
                  style={{ color: activeTab === 'settings' ? activeGreen : inactiveInk }}
                >
                  Settings
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </button>

        {/* Tab 4: Profile Avatar with Google-style Vertical Swipe */}
        <div
          onPointerDown={handleAvatarPointerDown}
          onPointerMove={handleAvatarPointerMove}
          onPointerUp={finishAvatarPointer}
          onPointerCancel={finishAvatarPointer}
          onWheel={handleAvatarWheel}
          title="Swipe up or down to switch Telegram account"
          className="relative h-full flex flex-col items-center justify-center rounded-full cursor-ns-resize touch-none select-none"
        >
          {activeTab === 'profile' && (
            <motion.div
              layoutId="tgNavActivePill"
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
              className={`absolute inset-x-0 inset-y-[3px] rounded-full ${
                dark ? 'bg-[#1F3A2B]' : 'bg-[#DCF3E6]'
              }`}
            />
          )}

          <div className="relative z-10 flex flex-col items-center justify-center">
            {/* Subtle multi-account SVG ring aura + steady vertical roller aperture */}
            <div
              style={{
                width: showLabels ? 24 : 36,
                height: showLabels ? 24 : 36,
              }}
              className="relative flex items-center justify-center transition-all duration-200"
            >
              {/* Crisp analytical vector ring — zero subpixel mask drift */}
              <svg
                viewBox="0 0 38 38"
                className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-200 ${
                  isSwiping ? 'opacity-100' : 'opacity-78'
                }`}
              >
                <defs>
                  <linearGradient id="navProfileRingGrad" x1="15%" y1="5%" x2="85%" y2="95%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor={currentAccount.accentHex} />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <circle
                  cx="19"
                  cy="19"
                  r="17.8"
                  fill="none"
                  stroke="url(#navProfileRingGrad)"
                  strokeWidth="2.0"
                />
              </svg>

              {/* Circular clip window for vertical tumbler slide */}
              <div
                className={`relative rounded-full overflow-hidden transition-all duration-200 ${
                  showLabels ? 'w-[18px] h-[18px]' : 'w-[28px] h-[28px]'
                }`}
              >
                {/* Previous Account (slides down from top when dragging down) */}
                {clampedDrag > 1 && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `translateY(${-33 + clampedDrag * 0.72}px) scale(${
                        0.76 + Math.min(clampedDrag / 45.8, 1) * 0.24
                      })`,
                      opacity: Math.min(1, clampedDrag / 22),
                    }}
                  >
                    <ChatAvatar
                      kind={prevAccount.avatar}
                      size={showLabels ? 18 : 28}
                    />
                  </div>
                )}

                {/* Current Active Account */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    transform: `translateY(${clampedDrag * 0.72}px) scale(${
                      1 - Math.min(Math.abs(clampedDrag) / 45.8, 1) * 0.24
                    })`,
                    opacity: Math.max(0, 1 - Math.abs(clampedDrag) / 45.8),
                  }}
                >
                  <ChatAvatar
                    kind={currentAccount.avatar}
                    size={showLabels ? 18 : 28}
                  />
                </div>

                {/* Next Account (slides up from bottom when dragging up) */}
                {clampedDrag < -1 && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `translateY(${33 + clampedDrag * 0.72}px) scale(${
                        0.76 + Math.min(Math.abs(clampedDrag) / 45.8, 1) * 0.24
                      })`,
                      opacity: Math.min(1, Math.abs(clampedDrag) / 22),
                    }}
                  >
                    <ChatAvatar
                      kind={nextAccount.avatar}
                      size={showLabels ? 18 : 28}
                    />
                  </div>
                )}
              </div>

              {/* Tiny vertical double-arrow cue beside avatar when idle & labels hidden */}
              {!showLabels && (
                <div
                  className={`absolute -right-[7px] flex flex-col items-center justify-center gap-[1px] pointer-events-none transition-opacity ${
                    isSwiping ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <span
                    className={`w-[3px] h-[3px] rounded-full ${
                      accountIndex === 0 ? 'bg-emerald-500 scale-125' : dark ? 'bg-white/40' : 'bg-black/30'
                    }`}
                  />
                  <span
                    className={`w-[3px] h-[3px] rounded-full ${
                      accountIndex === 1 ? 'bg-emerald-500 scale-125' : dark ? 'bg-white/40' : 'bg-black/30'
                    }`}
                  />
                  <span
                    className={`w-[3px] h-[3px] rounded-full ${
                      accountIndex === 2 ? 'bg-emerald-500 scale-125' : dark ? 'bg-white/40' : 'bg-black/30'
                    }`}
                  />
                </div>
              )}
            </div>

            <AnimatePresence initial={false}>
              {showLabels && (
                <motion.span
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 2 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.2 }}
                  className="tg-font text-[10.5px] font-medium leading-none overflow-hidden"
                  style={{ color: activeTab === 'profile' ? activeGreen : inactiveInk }}
                >
                  Profile
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
