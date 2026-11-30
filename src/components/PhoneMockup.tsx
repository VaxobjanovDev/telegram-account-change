import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ACCOUNTS } from '../data/accounts'
import { DemoFrameState } from '../hooks/useDemoChoreography'
import { FloatingNavBar, NavTab } from './FloatingNavBar'
import { TelegramScreens } from './TelegramScreens'

interface PhoneMockupProps {
  dark: boolean
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  showLabels: boolean
  accountIndex: number
  switchDirection: 'up' | 'down'
  onSwitchAccount: (dir: 'up' | 'down') => void
  onSelectAccountDirect: (idx: number) => void
  onToggleDark: () => void
  justSwitchedAt: number
  demoState: DemoFrameState
  isDemoMode: boolean
  onUserInteraction: () => void
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  dark,
  activeTab,
  onSelectTab,
  showLabels,
  accountIndex,
  switchDirection,
  onSwitchAccount,
  onSelectAccountDirect,
  onToggleDark,
  justSwitchedAt,
  demoState,
  isDemoMode,
  onUserInteraction,
}) => {
  const account = ACCOUNTS[accountIndex]

  const hasTilt =
    isDemoMode &&
    (Math.abs(demoState.tiltY) > 0.05 || Math.abs(demoState.tiltX) > 0.05)

  return (
    <motion.div
      animate={{
        rotateY: hasTilt ? demoState.tiltY : 0,
        rotateX: hasTilt ? demoState.tiltX : 0,
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={
        hasTilt
          ? {
              transformStyle: 'preserve-3d',
              perspective: 1400,
            }
          : undefined
      }
      className="relative select-none"
    >
      {/* Hardware Side Buttons (Cosmic Orange metallic details) */}
      {/* Left side: Action + Volume Up + Volume Down */}
      <div className="absolute -left-[3px] top-[122px] w-[3px] h-[24px] rounded-l-sm bg-gradient-to-b from-[#f4a456] to-[#b5520e]" />
      <div className="absolute -left-[3px] top-[168px] w-[3px] h-[46px] rounded-l-sm bg-gradient-to-b from-[#f4a456] to-[#b5520e]" />
      <div className="absolute -left-[3px] top-[224px] w-[3px] h-[46px] rounded-l-sm bg-gradient-to-b from-[#f4a456] to-[#b5520e]" />
      {/* Right side: Power Button */}
      <div className="absolute -right-[3px] top-[186px] w-[3px] h-[68px] rounded-r-sm bg-gradient-to-b from-[#f4a456] to-[#b5520e]" />

      {/* Outer Metallic Frame */}
      <div className="iphone-titanium-frame p-[5px] rounded-[54px]">
        {/* Inner Glossy Black Bezel */}
        <div className="iphone-inner-bezel p-[7px] rounded-[49px]">
          {/* Actual Screen Viewport (344 x 728 logical pixels) */}
          <div
            onPointerDown={() => {
              if (isDemoMode) onUserInteraction()
            }}
            className={`relative w-[344px] h-[728px] rounded-[42px] overflow-hidden flex flex-col transition-colors duration-300 ${
              dark ? 'bg-[#121316] text-white' : 'bg-white text-[#121519]'
            }`}
          >
            {/* Subtle Glass Top Specular Sheen */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[42px] z-50"
              style={{
                background:
                  'linear-gradient(155deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 24%, rgba(255,255,255,0) 100%)',
              }}
            />

            {/* iOS Status Bar + Dynamic Island */}
            <div className="relative h-[46px] px-[24px] pt-[11px] flex items-center justify-between shrink-0 z-30">
              <span
                className={`tg-font text-[13.5px] font-semibold tracking-tight ${
                  dark ? 'text-white' : 'text-[#121519]'
                }`}
              >
                9:41
              </span>

              {/* Dynamic Island Pill */}
              <div className="absolute left-1/2 -translate-x-1/2 top-[10px] w-[96px] h-[27px] rounded-full bg-black flex items-center justify-end pr-[8px] shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                <div className="w-[10px] h-[10px] rounded-full bg-[#111827] ring-1 ring-white/10 flex items-center justify-center">
                  <div className="w-[4px] h-[4px] rounded-full bg-[#1d4ed8]/60" />
                </div>
              </div>

              {/* Signal + Wi-Fi + Battery */}
              <div
                className={`flex items-center gap-[5px] ${
                  dark ? 'text-white' : 'text-[#121519]'
                }`}
              >
                {/* Signal bars */}
                <svg viewBox="0 0 18 12" className="w-[15px] h-[10px]" fill="currentColor">
                  <rect x="0" y="7" width="3" height="5" rx="0.8" />
                  <rect x="4.5" y="5" width="3" height="7" rx="0.8" />
                  <rect x="9" y="2.8" width="3" height="9.2" rx="0.8" />
                  <rect x="13.5" y="0.5" width="3" height="11.5" rx="0.8" />
                </svg>
                {/* Wi-Fi */}
                <svg viewBox="0 0 16 12" className="w-[14px] h-[10px]" fill="currentColor">
                  <path d="M8 9.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zm-3.2-2a4.6 4.6 0 0 1 6.4 0 .75.75 0 0 1-1.06 1.06 3.1 3.1 0 0 0-4.28 0A.75.75 0 0 1 4.8 7.2zm-2.6-2.6a8.2 8.2 0 0 1 11.6 0 .75.75 0 0 1-1.06 1.06 6.7 6.7 0 0 0-9.48 0A.75.75 0 0 1 2.2 4.6z" />
                </svg>
                {/* Battery */}
                <div className="flex items-center gap-[1.5px]">
                  <div
                    className={`w-[22px] h-[11px] rounded-[3.5px] border p-[1.5px] flex items-center ${
                      dark ? 'border-white/45' : 'border-black/35'
                    }`}
                  >
                    <div
                      className={`h-full w-[78%] rounded-[1.5px] ${
                        dark ? 'bg-white' : 'bg-[#121519]'
                      }`}
                    />
                  </div>
                  <div
                    className={`w-[1.5px] h-[4px] rounded-r-full ${
                      dark ? 'bg-white/45' : 'bg-black/35'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Active Telegram Screen Content */}
            <TelegramScreens
              dark={dark}
              activeTab={activeTab}
              account={account}
              accountIndex={accountIndex}
              switchDirection={switchDirection}
              onSelectAccountDirect={onSelectAccountDirect}
              onToggleDark={onToggleDark}
              onUserInteraction={onUserInteraction}
            />

            {/* Floating Liquid Glass Bottom Navigation Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-auto">
              {/* Subtle bottom gradient fade underneath floating pill */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[82px]"
                style={{
                  background: dark
                    ? 'linear-gradient(to top, rgba(18,19,22,0.92) 22%, rgba(18,19,22,0) 100%)'
                    : 'linear-gradient(to top, rgba(255,255,255,0.92) 22%, rgba(255,255,255,0) 100%)',
                }}
              />

              <FloatingNavBar
                dark={dark}
                activeTab={activeTab}
                onSelectTab={onSelectTab}
                showLabels={showLabels}
                accounts={ACCOUNTS}
                accountIndex={accountIndex}
                onSwitchAccount={onSwitchAccount}
                demoDragY={isDemoMode ? demoState.dragY : 0}
                demoPressingAvatar={isDemoMode ? demoState.cursorPressing : false}
                justSwitchedAt={justSwitchedAt}
                onUserInteraction={onUserInteraction}
              />

              {/* iOS Home Indicator Bar */}
              <div className="relative z-30 flex justify-center pb-[7px] -mt-[8px] pointer-events-none">
                <div
                  className={`w-[114px] h-[4.5px] rounded-full ${
                    dark ? 'bg-white/80' : 'bg-black/75'
                  }`}
                />
              </div>
            </div>

            {/* Translucent Touch Cursor matching welcome messages.mp4 */}
            <AnimatePresence>
              {isDemoMode && demoState.cursorVisible && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{
                    opacity: demoState.cursorPressing ? 0.92 : 0.72,
                    scale: demoState.cursorPressing ? 0.86 : 1,
                  }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  style={{
                    left: demoState.cursorX - 23,
                    top: demoState.cursorY - 23,
                  }}
                  className="pointer-events-none absolute z-40"
                >
                  {/* Outer press ripple */}
                  {demoState.cursorPressing && (
                    <span className="absolute -inset-2 rounded-full bg-amber-100/30 animate-ping" />
                  )}
                  <div
                    className="w-[46px] h-[46px] rounded-full border border-white/80 backdrop-blur-[2px]"
                    style={{
                      background:
                        'radial-gradient(circle at 38% 35%, rgba(255, 252, 240, 0.76) 0%, rgba(242, 224, 185, 0.56) 100%)',
                      boxShadow:
                        '0 6px 22px rgba(0, 0, 0, 0.24), inset 0 1px 3px rgba(255, 255, 255, 0.8)',
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
