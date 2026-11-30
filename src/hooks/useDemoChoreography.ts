import { useEffect, useRef, useState } from 'react'

export interface DemoFrameState {
  cursorVisible: boolean
  cursorX: number
  cursorY: number
  cursorPressing: boolean
  dragY: number
  phaseLabel: string
  tiltY: number
  tiltX: number
  cameraZoom: number
  cameraX: number
  cameraY: number
}

interface UseDemoChoreographyOptions {
  enabled: boolean
  onSetShowLabels: (show: boolean) => void
  onSwitchAccount: (direction: 'up' | 'down') => void
  onResetToFirstAccount: () => void
  onSelectChatsTab: () => void
}

const LOOP_MS = 14000

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t)

export function useDemoChoreography({
  enabled,
  onSetShowLabels,
  onSwitchAccount,
  onResetToFirstAccount,
  onSelectChatsTab,
}: UseDemoChoreographyOptions): DemoFrameState {
  const [frame, setFrame] = useState<DemoFrameState>({
    cursorVisible: false,
    cursorX: 286,
    cursorY: 679,
    cursorPressing: false,
    dragY: 0,
    phaseLabel: 'Current nav bar with labels',
    tiltY: 0,
    tiltX: 0,
    cameraZoom: 1,
    cameraX: 0,
    cameraY: 0,
  })

  const callbacksRef = useRef({
    onSetShowLabels,
    onSwitchAccount,
    onResetToFirstAccount,
    onSelectChatsTab,
  })
  callbacksRef.current = {
    onSetShowLabels,
    onSwitchAccount,
    onResetToFirstAccount,
    onSelectChatsTab,
  }

  useEffect(() => {
    if (!enabled) {
      setFrame((prev) => ({
        ...prev,
        cursorVisible: false,
        cursorPressing: false,
        dragY: 0,
        tiltY: 0,
        tiltX: 0,
        cameraZoom: 1,
        cameraX: 0,
        cameraY: 0,
      }))
      return
    }

    let rafId = 0
    const startTime = performance.now()
    let lastCycle = -1
    let firedTriggers = new Set<string>()

    const triggerOnce = (key: string, fn: () => void) => {
      if (!firedTriggers.has(key)) {
        firedTriggers.add(key)
        fn()
      }
    }

    const tick = (now: number) => {
      const elapsed = now - startTime
      const cycle = Math.floor(elapsed / LOOP_MS)
      const t = elapsed % LOOP_MS

      if (cycle !== lastCycle) {
        lastCycle = cycle
        firedTriggers = new Set<string>()
        callbacksRef.current.onSelectChatsTab()
        callbacksRef.current.onResetToFirstAccount()
        callbacksRef.current.onSetShowLabels(true)
      }

      // 1. Zoom IN FIRST (800..1600), THEN hide nav titles in zoomed-in view (1750)
      if (t >= 1750) {
        triggerOnce('hideLabels', () => callbacksRef.current.onSetShowLabels(false))
      }

      // 2. Account switches happen strictly at the end of each 0 -> ±45.8px drag (zero jump/flash!)
      if (t >= 3360) {
        triggerOnce('swipeUp1', () => callbacksRef.current.onSwitchAccount('up'))
      }
      if (t >= 6900) {
        triggerOnce('swipeUp2', () => callbacksRef.current.onSwitchAccount('up'))
      }
      if (t >= 10340) {
        triggerOnce('swipeDown1', () => callbacksRef.current.onSwitchAccount('down'))
      }
      if (t >= 11400) {
        triggerOnce('swipeDown2', () => callbacksRef.current.onSwitchAccount('down'))
      }

      const avatarX = 286
      const avatarY = 679

      let cursorVisible = false
      let cursorX = avatarX
      let cursorY = avatarY
      let cursorPressing = false
      let dragY = 0
      let phaseLabel = 'Current: Labeled navigation bar'
      let tiltY = 0
      let tiltX = 0

      // Smooth Pro Camera zoom amount (0 = full phone, 1 = zoomed on nav bar)
      let zoomAmount = 0
      if (t >= 800 && t < 1600) {
        zoomAmount = easeInOut((t - 800) / 800)
      } else if (t >= 1600 && t < 3600) {
        zoomAmount = 1
      } else if (t >= 3600 && t < 4350) {
        zoomAmount = 1 - easeInOut((t - 3600) / 750)
      } else if (t >= 5200 && t < 5950) {
        zoomAmount = easeInOut((t - 5200) / 750)
      } else if (t >= 5950 && t < 7100) {
        zoomAmount = 1
      } else if (t >= 7100 && t < 7850) {
        zoomAmount = 1 - easeInOut((t - 7100) / 750)
      } else if (t >= 8700 && t < 9450) {
        zoomAmount = easeInOut((t - 8700) / 750)
      } else if (t >= 9450 && t < 11900) {
        zoomAmount = 1
      } else if (t >= 11900 && t < 12650) {
        zoomAmount = 1 - easeInOut((t - 11900) / 750)
      }

      // Keep 3D tilt only when zoomed out; strictly flat 2D when zoomed in
      if (t < 700) {
        tiltY = lerp(-5, 0, easeInOut(t / 700)) * (1 - zoomAmount)
        tiltX = lerp(2.5, 0, easeInOut(t / 700)) * (1 - zoomAmount)
      } else if (t > 12700) {
        tiltY = lerp(0, 4.5, easeInOut((t - 12700) / 1300)) * (1 - zoomAmount)
      }

      // Cursor & continuous swipe beats (0 -> ±45.8px then instant handoff at switch frame)
      if (t < 800) {
        phaseLabel = 'Full view with labeled nav bar'
      } else if (t < 1750) {
        phaseLabel = 'Zooming in to navigation bar'
      } else if (t < 2450) {
        phaseLabel = 'Titles hidden • Icons enlarged'
      } else if (t < 2850) {
        phaseLabel = 'Touch Profile avatar'
        cursorVisible = true
        const p = easeInOut((t - 2450) / 400)
        cursorX = lerp(avatarX - 36, avatarX, p)
        cursorY = lerp(avatarY - 46, avatarY, p)
      } else if (t < 3360) {
        phaseLabel = 'Swipe UP → Work Studio'
        cursorVisible = true
        cursorPressing = true
        const p = easeInOut((t - 2850) / 510)
        dragY = -45.8 * p
        cursorY = avatarY - 38 * p
      } else if (t < 3620) {
        phaseLabel = 'Switched to Work Studio'
        cursorVisible = t < 3550
        cursorY = avatarY - 38
      } else if (t < 5200) {
        phaseLabel = 'Work Studio active'
      } else if (t < 6000) {
        phaseLabel = 'Zoom in to switch again'
      } else if (t < 6380) {
        phaseLabel = 'Touch Profile avatar'
        cursorVisible = true
        const p = easeInOut((t - 6000) / 380)
        cursorX = lerp(avatarX - 32, avatarX, p)
        cursorY = lerp(avatarY - 44, avatarY, p)
      } else if (t < 6900) {
        phaseLabel = 'Swipe UP → Media Hub'
        cursorVisible = true
        cursorPressing = true
        const p = easeInOut((t - 6380) / 520)
        dragY = -45.8 * p
        cursorY = avatarY - 38 * p
      } else if (t < 7120) {
        phaseLabel = 'Switched to Media Hub'
        cursorVisible = t < 7060
        cursorY = avatarY - 38
      } else if (t < 8700) {
        phaseLabel = 'Media Hub active'
      } else if (t < 9450) {
        phaseLabel = 'Zoom in to swipe back'
      } else if (t < 9820) {
        phaseLabel = 'Touch Profile avatar'
        cursorVisible = true
        const p = easeInOut((t - 9450) / 370)
        cursorX = lerp(avatarX - 32, avatarX, p)
        cursorY = lerp(avatarY - 44, avatarY, p)
      } else if (t < 10340) {
        phaseLabel = 'Swipe DOWN → Work Studio'
        cursorVisible = true
        cursorPressing = true
        const p = easeInOut((t - 9820) / 520)
        dragY = 45.8 * p
        cursorY = avatarY + 38 * p
      } else if (t < 10880) {
        phaseLabel = 'Returned to Work Studio'
        cursorVisible = true
        const p = easeInOut(Math.min(1, (t - 10440) / 380))
        cursorY = lerp(avatarY + 38, avatarY, p)
      } else if (t < 11400) {
        phaseLabel = 'Swipe DOWN → Personal'
        cursorVisible = true
        cursorPressing = true
        const p = easeInOut((t - 10880) / 520)
        dragY = 45.8 * p
        cursorY = avatarY + 38 * p
      } else if (t < 11700) {
        phaseLabel = 'Returned to Personal (@GavsiddinBoy)'
        cursorVisible = t < 11620
        cursorY = avatarY + 38
      } else {
        phaseLabel = 'Back to Personal (@GavsiddinBoy)'
      }

      const cameraZoom = lerp(1, 1.95, zoomAmount)
      const cameraY = lerp(0, -490, zoomAmount)
      const cameraX = lerp(0, -20, zoomAmount)

      setFrame({
        cursorVisible,
        cursorX,
        cursorY,
        cursorPressing,
        dragY,
        phaseLabel,
        tiltY,
        tiltX,
        cameraZoom,
        cameraX,
        cameraY,
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [enabled])

  return frame
}
