import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Hand,
  Moon,
  Pause,
  Play,
  Sun,
  Tag,
} from 'lucide-react'
import { PhoneMockup } from './components/PhoneMockup'
import { NavTab } from './components/FloatingNavBar'
import { ACCOUNTS } from './data/accounts'
import { useDemoChoreography } from './hooks/useDemoChoreography'

export function App() {
  const [dark, setDark] = useState(false)
  const [activeTab, setActiveTab] = useState<NavTab>('chats')
  const [showLabels, setShowLabels] = useState(false)
  const [accountIndex, setAccountIndex] = useState(0)
  const [switchDirection, setSwitchDirection] = useState<'up' | 'down'>('up')
  const [justSwitchedAt, setJustSwitchedAt] = useState(0)

  // Start in Video Showcase Demo mode with hidden studio controls by default
  const [isDemoMode, setIsDemoMode] = useState(true)
  const [cinemaCleanMode, setCinemaCleanMode] = useState(true)
  const [scale, setScale] = useState(1)

  // Keep phone comfortably scaled inside any viewport height
  useEffect(() => {
    const updateScale = () => {
      const availH = window.innerHeight - (cinemaCleanMode ? 48 : 148)
      const availW = window.innerWidth - 32
      const sH = availH / 756
      const sW = availW / 372
      setScale(Math.max(0.55, Math.min(1.06, Math.min(sH, sW))))
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [cinemaCleanMode])

  const handleSwitchAccount = useCallback((direction: 'up' | 'down') => {
    setSwitchDirection(direction)
    setAccountIndex((prev) =>
      direction === 'up'
        ? (prev + 1) % ACCOUNTS.length
        : (prev - 1 + ACCOUNTS.length) % ACCOUNTS.length,
    )
    setJustSwitchedAt(Date.now())
  }, [])

  const handleSelectAccountDirect = useCallback(
    (idx: number) => {
      if (idx === accountIndex) return
      setSwitchDirection(idx > accountIndex ? 'up' : 'down')
      setAccountIndex(idx)
      setJustSwitchedAt(Date.now())
    },
    [accountIndex],
  )

  const handleResetToFirst = useCallback(() => {
    setSwitchDirection('down')
    setAccountIndex(0)
  }, [])

  const handleSelectChatsTab = useCallback(() => {
    setActiveTab('chats')
  }, [])

  const handleUserInteraction = useCallback(() => {
    if (isDemoMode) {
      setIsDemoMode(false)
      setShowLabels(false)
    }
  }, [isDemoMode])

  const demoState = useDemoChoreography({
    enabled: isDemoMode,
    onSetShowLabels: setShowLabels,
    onSwitchAccount: handleSwitchAccount,
    onResetToFirstAccount: handleResetToFirst,
    onSelectChatsTab: handleSelectChatsTab,
  })

  // Keyboard shortcuts for quick testing & clean recording
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        setIsDemoMode((v) => !v)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setIsDemoMode(false)
        handleSwitchAccount('up')
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setIsDemoMode(false)
        handleSwitchAccount('down')
      } else if (e.key.toLowerCase() === 't') {
        setDark((v) => !v)
      } else if (e.key.toLowerCase() === 'l') {
        setIsDemoMode(false)
        setShowLabels((v) => !v)
      } else if (e.key.toLowerCase() === 'h') {
        setCinemaCleanMode((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleSwitchAccount])

  // Re-trigger render clearance after justSwitchedAt toast expires
  useEffect(() => {
    if (!justSwitchedAt) return
    const timer = window.setTimeout(() => setJustSwitchedAt(0), 1750)
    return () => window.clearTimeout(timer)
  }, [justSwitchedAt])

  const currentAccount = ACCOUNTS[accountIndex]

  return (
    <div className="studio-backdrop w-screen h-screen overflow-hidden flex flex-col items-center justify-center relative select-none">
      {/* Subtle Top Story / Feature Pill */}
      <AnimatePresence>
        {!cinemaCleanMode && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/28 backdrop-blur-xl border border-white/20 text-white shadow-lg"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isDemoMode ? 'bg-emerald-300 animate-pulse' : 'bg-amber-300'
              }`}
            />
            <span className="text-[12.5px] font-semibold tracking-tight whitespace-nowrap">
              {isDemoMode
                ? demoState.phaseLabel
                : `Interactive • ${currentAccount.label} (${currentAccount.username}) — Drag Avatar ↑↓`}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Centered iPhone Studio Stage: outer translates cleanly, inner uses pure CSS zoom so mid-zoom never blurs */}
      <div
        className="relative z-20 flex items-center justify-center"
        style={{
          transform: `translate(${(isDemoMode ? demoState.cameraX : 0) * scale}px, ${(isDemoMode ? demoState.cameraY : 0) * scale}px)`,
          marginBottom: cinemaCleanMode ? 0 : 34,
          marginTop: cinemaCleanMode ? 0 : 18,
        }}
      >
        <div style={{ zoom: scale * (isDemoMode ? demoState.cameraZoom : 1) }}>
          <PhoneMockup
            dark={dark}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            showLabels={showLabels}
            accountIndex={accountIndex}
            switchDirection={switchDirection}
            onSwitchAccount={handleSwitchAccount}
            onSelectAccountDirect={handleSelectAccountDirect}
            onToggleDark={() => setDark((d) => !d)}
            justSwitchedAt={justSwitchedAt}
            demoState={demoState}
            isDemoMode={isDemoMode}
            onUserInteraction={handleUserInteraction}
          />
        </div>
      </div>

      {/* Bottom Floating Studio Control Bar */}
      <AnimatePresence>
        {!cinemaCleanMode ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/38 backdrop-blur-2xl border border-white/20 text-white shadow-[0_14px_40px_rgba(0,0,0,0.28)] max-w-[96vw]"
          >
            {/* Play / Interactive Toggle */}
            <button
              type="button"
              onClick={() => setIsDemoMode((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                isDemoMode
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'bg-white/12 hover:bg-white/20 text-white'
              }`}
            >
              {isDemoMode ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Promo Demo</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play Demo</span>
                </>
              )}
            </button>

            {!isDemoMode && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2 text-[11px] text-white/80">
                <Hand className="w-3.5 h-3.5 text-amber-300" />
                Drag avatar
              </span>
            )}

            <div className="w-[1px] h-5 bg-white/18 mx-0.5" />

            {/* Light / Dark Mode Toggle matching both screenshots */}
            <button
              type="button"
              onClick={() => setDark((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/22 text-[12px] font-medium transition-colors cursor-pointer"
              title="Toggle Light / Dark Telegram theme (T)"
            >
              {dark ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-sky-300" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span>Light</span>
                </>
              )}
            </button>

            {/* Compare Before/After Nav Labels */}
            <button
              type="button"
              onClick={() => {
                setIsDemoMode(false)
                setShowLabels((v) => !v)
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                !showLabels
                  ? 'bg-emerald-500/85 text-white'
                  : 'bg-white/12 hover:bg-white/22 text-white'
              }`}
              title="Compare: Icon-Only vs With Titles (L)"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>{showLabels ? 'Titles: ON (Old)' : 'No Titles (New)'}</span>
            </button>

            <div className="w-[1px] h-5 bg-white/18 mx-0.5" />

            {/* Manual Quick Swipe Up / Down Triggers */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setIsDemoMode(false)
                  handleSwitchAccount('up')
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/12 hover:bg-white/22 text-[12px] font-medium transition-colors cursor-pointer"
                title="Swipe Up → Next Account (ArrowUp)"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Swipe Up</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsDemoMode(false)
                  handleSwitchAccount('down')
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/12 hover:bg-white/22 text-[12px] font-medium transition-colors cursor-pointer"
                title="Swipe Down → Back (ArrowDown)"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Swipe Down</span>
              </button>
            </div>

            <div className="w-[1px] h-5 bg-white/18 mx-0.5" />

            {/* Pure Cinema Clean Mode */}
            <button
              type="button"
              onClick={() => setCinemaCleanMode(true)}
              className="p-1.5 rounded-full bg-white/12 hover:bg-white/22 transition-colors cursor-pointer"
              title="Clean Video Stage — hide controls (H)"
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ) : (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            whileHover={{ opacity: 1 }}
            onClick={() => setCinemaCleanMode(false)}
            className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 text-white text-[11.5px] font-medium cursor-pointer"
            title="Show controls (H)"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Controls (H)</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
