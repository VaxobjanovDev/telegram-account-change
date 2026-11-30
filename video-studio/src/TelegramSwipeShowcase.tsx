import React from 'react'
import { loadFont } from '@remotion/google-fonts/PlusJakartaSans'
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'
import { Camera, Check, MoreVertical, Search, VolumeX } from 'lucide-react'
import { ACCOUNTS, ChatItem, TelegramAccount } from './accounts'
import { VideoAvatar } from './VideoAvatars'

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
})

export type ShowcaseProps = {
  readonly dark: boolean
}

const SCREEN_W = 360
const SCREEN_H = 760
// True 1920x1920 native CSS zoom range (no transform: scale upscaling blur!)
const BASE_ZOOM = 2.06
const TARGET_ZOOM = 4.02

const VerifiedIcon: React.FC = () => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 15,
      height: 15,
      borderRadius: 9999,
      backgroundColor: '#24B35E',
      color: '#FFFFFF',
      marginLeft: 5,
      flexShrink: 0,
    }}
  >
    <Check size={10} strokeWidth={3.2} />
  </span>
)

const ChatListLayer: React.FC<{
  readonly account: TelegramAccount
  readonly dark: boolean
  readonly opacity: number
  readonly translateY: number
}> = ({ account, dark, opacity, translateY }) => {
  if (opacity <= 0.01) return null
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {/* Top App Bar: clean Telegram title + 3-dot icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 16px 8px',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: dark ? '#FFFFFF' : '#1BA854',
          }}
        >
          Telegram
        </span>
        <MoreVertical size={19} color={dark ? '#E5E7EB' : '#1F2937'} />
      </div>

      {/* Search Pill */}
      <div style={{ padding: '0 14px 8px', flexShrink: 0 }}>
        <div
          style={{
            height: 40,
            borderRadius: 9999,
            backgroundColor: dark ? '#222428' : '#F2F3F5',
            color: dark ? '#8E959E' : '#7E858E',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 14px',
          }}
        >
          <Search size={16} strokeWidth={2} />
          <span style={{ fontSize: 14, fontWeight: 400 }}>Search Chats</span>
        </div>
      </div>

      {/* Chats */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {account.chats.map((chat: ChatItem) => {
          const isArchived = chat.id === 'archived'
          const badgeBg = chat.unreadActive
            ? '#22B157'
            : isArchived || chat.muted || !chat.unreadActive
              ? dark
                ? '#3C4249'
                : '#B7BFC5'
              : '#22B157'

          return (
            <div
              key={chat.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '7.5px 14px',
              }}
            >
              <VideoAvatar kind={chat.avatar} size={50} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
                    <span
                      style={{
                        fontSize: 14.5,
                        fontWeight: 600,
                        letterSpacing: '-0.01em',
                        color: dark ? '#F3F4F6' : '#121519',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {chat.title}
                    </span>
                    {chat.verified && <VerifiedIcon />}
                    {chat.muted && (
                      <VolumeX
                        size={13}
                        strokeWidth={2}
                        color={dark ? '#6E7681' : '#A0A6AE'}
                        style={{ marginLeft: 5, flexShrink: 0 }}
                      />
                    )}
                  </div>
                  {chat.time && (
                    <span
                      style={{
                        fontSize: 11,
                        color: dark ? '#7F8790' : '#8C939C',
                        flexShrink: 0,
                      }}
                    >
                      {chat.time}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginTop: 2,
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      color: dark ? '#8E96A0' : '#777E87',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    {chat.subtitleIcon === 'photo' && (
                      <span
                        style={{
                          display: 'inline-block',
                          width: 12,
                          height: 12,
                          borderRadius: 2,
                          backgroundColor: 'rgba(16, 185, 129, 0.25)',
                          border: '1px solid rgba(16, 185, 129, 0.45)',
                          flexShrink: 0,
                        }}
                      />
                    )}
                    {chat.subtitleIcon === 'video' && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 13,
                          height: 13,
                          borderRadius: 9999,
                          backgroundColor: 'rgba(156, 163, 175, 0.3)',
                          fontSize: 8,
                          flexShrink: 0,
                        }}
                      >
                        ▶
                      </span>
                    )}
                    {chat.senderPrefix && (
                      <span
                        style={{
                          color: chat.senderPrefixGreen
                            ? dark
                              ? '#36C96E'
                              : '#1DA353'
                            : undefined,
                          fontWeight: 500,
                        }}
                      >
                        {chat.senderPrefix}
                      </span>
                    )}
                    <span
                      style={{
                        color: chat.subtitleHighlight
                          ? dark
                            ? '#36C96E'
                            : '#1DA353'
                          : undefined,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {chat.subtitle}
                    </span>
                  </div>

                  {chat.unread !== undefined && chat.unread > 0 && (
                    <span
                      style={{
                        flexShrink: 0,
                        minWidth: 20,
                        height: 20,
                        padding: '0 6px',
                        borderRadius: 9999,
                        fontSize: 11,
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: badgeBg,
                        color: dark && !chat.unreadActive ? '#E5E7EB' : '#FFFFFF',
                      }}
                    >
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Camera + Green New Message FABs */}
      <div
        style={{
          position: 'absolute',
          right: 14,
          bottom: 84,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: dark ? 'rgba(37, 40, 46, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.06)',
            color: dark ? '#F3F4F6' : '#1F2937',
            boxShadow: dark ? '0 6px 18px rgba(0,0,0,0.45)' : '0 6px 18px rgba(0,0,0,0.14)',
          }}
        >
          <Camera size={19} strokeWidth={1.9} />
        </div>
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 9999,
            backgroundColor: '#22B157',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 22px rgba(34, 177, 87, 0.38)',
          }}
        >
          <svg viewBox="0 0 24 24" width={23} height={23} fill="currentColor">
            <path d="M12 3.5c-4.95 0-8.95 3.6-8.95 8.05 0 1.93.75 3.7 2.02 5.1-.16 1.32-.69 2.48-1.48 3.4-.17.2-.03.51.23.51 1.6 0 3.1-.53 4.25-1.3 1.2.4 2.5.62 3.93.62 4.95 0 8.95-3.6 8.95-8.05S16.95 3.5 12 3.5z" />
            <path d="M12 8.2v6.6M8.7 11.5h6.6" stroke="#22B157" strokeWidth="2.1" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export const TelegramSwipeShowcase: React.FC<ShowcaseProps> = ({ dark }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const smooth = Easing.bezier(0.22, 1, 0.36, 1)
  const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const }

  // 1. Camera Zoom IN / OUT across 3 accounts (840 frames = 14s @ 60fps)
  // Beat 1 (0..48): Full phone WITH titles visible
  // Beat 2 (48..96): Camera zooms IN onto nav bar WHILE titles are still visible
  // Beat 3 (104..142): Titles hide in zoomed-in view, icons grow larger
  // Beat 4 (150..210): Swipe UP #1 (Personal -> Work Studio)
  // Beat 5 (216..312): Zoom OUT to show Work Studio
  // Beat 6 (312..426): Zoom IN -> Swipe UP #2 (Work Studio -> Media Hub) -> Zoom OUT (426..522)
  // Beat 7 (522..714): Zoom IN -> Swipe DOWN #1 (Media Hub -> Work Studio) -> Swipe DOWN #2 (Work Studio -> Personal)
  // Beat 8 (714..840): Zoom OUT to show Personal restored
  const zoomIn1 = spring({ frame: frame - 48, fps, config: { damping: 24, stiffness: 110 } })
  const zoomOut1 = spring({ frame: frame - 216, fps, config: { damping: 24, stiffness: 100 } })
  const zoomIn2 = spring({ frame: frame - 312, fps, config: { damping: 24, stiffness: 110 } })
  const zoomOut2 = spring({ frame: frame - 426, fps, config: { damping: 24, stiffness: 100 } })
  const zoomIn3 = spring({ frame: frame - 522, fps, config: { damping: 24, stiffness: 110 } })
  const zoomOut3 = spring({ frame: frame - 714, fps, config: { damping: 24, stiffness: 100 } })

  const zoomFactor =
    (zoomIn1 - zoomOut1) + (zoomIn2 - zoomOut2) + (zoomIn3 - zoomOut3)
  const clampedZoom = Math.max(0, Math.min(1, zoomFactor))

  // Smooth intro / outro subtle 3D studio tilt only when zoomed out; strictly flat 2D when zoomed in
  const introTiltY = interpolate(frame, [0, 42], [-5.5, 0], { ...clamp, easing: smooth })
  const outroTiltY = interpolate(frame, [765, 840], [0, 4.5], { ...clamp, easing: smooth })
  const introTiltX = interpolate(frame, [0, 42], [2.5, 0], { ...clamp, easing: smooth })
  const activeTiltY = (introTiltY + outroTiltY) * (1 - clampedZoom)
  const activeTiltX = introTiltX * (1 - clampedZoom)

  const activeZoom = interpolate(clampedZoom, [0, 1], [BASE_ZOOM, TARGET_ZOOM])
  const cameraTranslateY = interpolate(clampedZoom, [0, 1], [0, -1095])
  const cameraTranslateX = interpolate(clampedZoom, [0, 1], [0, -42])

  // 2. Nav titles hide ONLY AFTER camera has zoomed into the navigation bar (frames 104..140)
  const labelProgress = interpolate(frame, [104, 140], [1, 0], { ...clamp, easing: smooth })

  // 3. Continuous Account Tumbler Position (0 = Personal, 1 = Work Studio, 2 = Media Hub)
  // Zero jumps, zero wrong-avatar flash!
  const stepUp1 = interpolate(frame, [172, 202], [0, 1], { ...clamp, easing: smooth })
  const stepUp2 = interpolate(frame, [384, 414], [0, 1], { ...clamp, easing: smooth })
  const stepDown1 = interpolate(frame, [590, 620], [0, 1], { ...clamp, easing: smooth })
  const stepDown2 = interpolate(frame, [654, 684], [0, 1], { ...clamp, easing: smooth })

  const tumblerPos = stepUp1 + stepUp2 - stepDown1 - stepDown2
  const accountIndex = Math.max(0, Math.min(ACCOUNTS.length - 1, Math.round(tumblerPos)))
  const currentAccount = ACCOUNTS[accountIndex]
  const isActivelySwiping =
    Math.abs(tumblerPos - Math.round(tumblerPos)) > 0.015 ||
    (frame >= 166 && frame <= 206) ||
    (frame >= 378 && frame <= 418) ||
    (frame >= 584 && frame <= 690)

  // Screen cross-slide transitions aligned with tumbler crossing 0.5 / 1.5
  const s0Out = interpolate(frame, [186, 206], [1, 0], { ...clamp, easing: smooth })
  const s1In1 = interpolate(frame, [186, 206], [0, 1], { ...clamp, easing: smooth })
  const s1Out1 = interpolate(frame, [398, 418], [1, 0], { ...clamp, easing: smooth })
  const s2In = interpolate(frame, [398, 418], [0, 1], { ...clamp, easing: smooth })
  const s2Out = interpolate(frame, [604, 624], [1, 0], { ...clamp, easing: smooth })
  const s1In2 = interpolate(frame, [604, 624], [0, 1], { ...clamp, easing: smooth })
  const s1Out2 = interpolate(frame, [668, 688], [1, 0], { ...clamp, easing: smooth })
  const s0InBack = interpolate(frame, [668, 688], [0, 1], { ...clamp, easing: smooth })

  const acc0Opacity = frame < 206 ? s0Out : frame >= 668 ? s0InBack : 0
  const acc1Opacity =
    frame >= 186 && frame < 418
      ? Math.min(s1In1, s1Out1)
      : frame >= 604 && frame < 688
        ? Math.min(s1In2, s1Out2)
        : 0
  const acc2Opacity = frame >= 398 && frame < 624 ? Math.min(s2In, s2Out) : 0

  const acc0Y =
    frame < 206
      ? interpolate(frame, [186, 206], [0, -18], { ...clamp, easing: smooth })
      : interpolate(frame, [668, 688], [-22, 0], { ...clamp, easing: smooth })
  const acc1Y =
    frame < 418
      ? frame < 398
        ? interpolate(frame, [186, 206], [22, 0], { ...clamp, easing: smooth })
        : interpolate(frame, [398, 418], [0, -18], { ...clamp, easing: smooth })
      : frame < 668
        ? interpolate(frame, [604, 624], [-22, 0], { ...clamp, easing: smooth })
        : interpolate(frame, [668, 688], [0, 18], { ...clamp, easing: smooth })
  const acc2Y =
    frame < 604
      ? interpolate(frame, [398, 418], [22, 0], { ...clamp, easing: smooth })
      : interpolate(frame, [604, 624], [0, 18], { ...clamp, easing: smooth })

  // 4. Touch Cursor presence, pressing & movement (matches exact swipe strokes)
  const avatarX = 299
  const avatarY = 710

  const cFade1 = interpolate(frame, [148, 160, 206, 218], [0, 0.85, 0.85, 0], clamp)
  const cFade2 = interpolate(frame, [360, 372, 418, 430], [0, 0.85, 0.85, 0], clamp)
  const cFade3 = interpolate(frame, [566, 578, 690, 704], [0, 0.85, 0.85, 0], clamp)
  const cursorOpacity = Math.max(cFade1, cFade2, cFade3)

  const cursorPress =
    (frame >= 166 && frame <= 204) ||
    (frame >= 378 && frame <= 416) ||
    (frame >= 584 && frame <= 622) ||
    (frame >= 648 && frame <= 686)

  let cursorOffsetX = 0
  let cursorOffsetY = 0
  if (frame >= 148 && frame < 168) {
    cursorOffsetX = interpolate(frame, [148, 166], [-40, 0], { ...clamp, easing: smooth })
    cursorOffsetY = interpolate(frame, [148, 166], [-50, 0], { ...clamp, easing: smooth })
  } else if (frame >= 172 && frame <= 218) {
    cursorOffsetY = interpolate(frame, [172, 202], [0, -38], { ...clamp, easing: smooth })
  } else if (frame >= 360 && frame < 380) {
    cursorOffsetX = interpolate(frame, [360, 378], [-36, 0], { ...clamp, easing: smooth })
    cursorOffsetY = interpolate(frame, [360, 378], [-48, 0], { ...clamp, easing: smooth })
  } else if (frame >= 384 && frame <= 430) {
    cursorOffsetY = interpolate(frame, [384, 414], [0, -38], { ...clamp, easing: smooth })
  } else if (frame >= 566 && frame < 586) {
    cursorOffsetX = interpolate(frame, [566, 584], [-36, 0], { ...clamp, easing: smooth })
    cursorOffsetY = interpolate(frame, [566, 584], [-48, 0], { ...clamp, easing: smooth })
  } else if (frame >= 590 && frame < 626) {
    cursorOffsetY = interpolate(frame, [590, 620], [0, 38], { ...clamp, easing: smooth })
  } else if (frame >= 626 && frame < 650) {
    // Lift cursor smoothly back onto avatar center before 2nd downward swipe
    cursorOffsetY = interpolate(frame, [626, 646], [38, 0], { ...clamp, easing: smooth })
  } else if (frame >= 654 && frame <= 704) {
    cursorOffsetY = interpolate(frame, [654, 684], [0, 38], { ...clamp, easing: smooth })
  }

  // 5. Floating Account Preview Pill visibility
  const pillAlpha1 = interpolate(frame, [170, 180, 232, 248], [0, 1, 1, 0], clamp)
  const pillAlpha2 = interpolate(frame, [382, 392, 444, 460], [0, 1, 1, 0], clamp)
  const pillAlpha3 = interpolate(frame, [588, 598, 706, 722], [0, 1, 1, 0], clamp)
  const previewPillOpacity = Math.max(pillAlpha1, pillAlpha2, pillAlpha3)

  // Nav sizing interpolated from labelProgress (1 = Old labeled 62px, 0 = New icon-only 54px)
  const pillHeight = interpolate(labelProgress, [0, 1], [54, 62])
  const iconSize = interpolate(labelProgress, [0, 1], [25, 20])
  const chatsIconSize = interpolate(labelProgress, [0, 1], [26, 21])
  const avatarSize = interpolate(labelProgress, [0, 1], [31, 23])

  const activeGreen = dark ? '#34D06E' : '#1BA854'
  const inactiveInk = dark ? '#A4ABB3' : '#4E555E'

  // Subtle background drift
  const bgShiftX = interpolate(frame, [0, 840], [-20, 20], clamp)
  const bgShiftY = interpolate(frame, [0, 840], [-14, 14], clamp)

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        overflow: 'hidden',
        background:
          'linear-gradient(122deg, #f59e0b 0%, #eab308 32%, #84cc16 64%, #22c55e 100%)',
      }}
    >
      {/* Multi-stop lush studio aura matching welcome messages.mp4 */}
      <AbsoluteFill
        style={{
          transform: `translate(${bgShiftX}px, ${bgShiftY}px) scale(1.08)`,
          background:
            'radial-gradient(circle at 14% 24%, rgba(255, 196, 28, 0.96) 0%, rgba(255, 196, 28, 0) 54%), radial-gradient(circle at 86% 22%, rgba(34, 197, 94, 0.92) 0%, rgba(34, 197, 94, 0) 56%), radial-gradient(circle at 80% 85%, rgba(22, 163, 74, 0.96) 0%, rgba(22, 163, 74, 0) 55%), radial-gradient(circle at 22% 84%, rgba(234, 179, 8, 0.95) 0%, rgba(234, 179, 8, 0) 58%)',
        }}
      />

      {/* Camera Rig Container: parent handles pure pixel pan, child uses native CSS zoom so every mid-zoom frame is 100% vector crisp */}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate(${cameraTranslateX}px, ${cameraTranslateY}px)`,
          perspective: Math.abs(activeTiltX) > 0.05 || Math.abs(activeTiltY) > 0.05 ? 2800 : undefined,
        }}
      >
        <div
          style={{
            position: 'relative',
            zoom: activeZoom,
            transform:
              Math.abs(activeTiltX) > 0.05 || Math.abs(activeTiltY) > 0.05
                ? `rotateY(${activeTiltY}deg) rotateX(${activeTiltX}deg)`
                : undefined,
          }}
        >
          {/* Side Hardware Buttons */}
          <div style={{ position: 'absolute', left: -3, top: 126, width: 3, height: 24, borderRadius: '3px 0 0 3px', background: 'linear-gradient(180deg, #f4a456, #b5520e)' }} />
          <div style={{ position: 'absolute', left: -3, top: 172, width: 3, height: 46, borderRadius: '3px 0 0 3px', background: 'linear-gradient(180deg, #f4a456, #b5520e)' }} />
          <div style={{ position: 'absolute', left: -3, top: 228, width: 3, height: 46, borderRadius: '3px 0 0 3px', background: 'linear-gradient(180deg, #f4a456, #b5520e)' }} />
          <div style={{ position: 'absolute', right: -3, top: 190, width: 3, height: 68, borderRadius: '0 3px 3px 0', background: 'linear-gradient(180deg, #f4a456, #b5520e)' }} />

          {/* Cosmic Orange Titanium Frame */}
          <div
            style={{
              padding: 5,
              borderRadius: 54,
              background:
                'linear-gradient(145deg, #f09b4a 0%, #cc651c 22%, #e88a36 48%, #b65310 74%, #e68e3d 100%)',
              boxShadow:
                '0 34px 80px -18px rgba(0,0,0,0.42), 0 14px 32px -12px rgba(0,0,0,0.28), inset 0 1.5px 2px rgba(255,232,198,0.72), inset 0 -1.5px 2px rgba(105,42,4,0.65)',
            }}
          >
            {/* Inner Black Bezel */}
            <div
              style={{
                padding: 7,
                borderRadius: 49,
                backgroundColor: '#0a0a0c',
                boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.08), 0 0 0 1px rgba(0,0,0,0.65)',
              }}
            >
              {/* Screen Viewport (360 x 760) */}
              <div
                style={{
                  position: 'relative',
                  width: SCREEN_W,
                  height: SCREEN_H,
                  borderRadius: 42,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: dark ? '#121316' : '#FFFFFF',
                  color: dark ? '#FFFFFF' : '#121519',
                }}
              >
                {/* Glass Specular Sheen */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 42,
                    zIndex: 50,
                    pointerEvents: 'none',
                    background:
                      'linear-gradient(155deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 24%)',
                  }}
                />

                {/* Status Bar + Dynamic Island */}
                <div
                  style={{
                    position: 'relative',
                    height: 46,
                    padding: '11px 24px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexShrink: 0,
                    zIndex: 30,
                  }}
                >
                  <span style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.02em' }}>
                    9:41
                  </span>

                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      top: 10,
                      width: 96,
                      height: 27,
                      borderRadius: 9999,
                      backgroundColor: '#000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingRight: 8,
                    }}
                  >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 9999,
                        backgroundColor: '#111827',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: 9999,
                          backgroundColor: 'rgba(29, 78, 216, 0.65)',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <svg viewBox="0 0 18 12" width={15} height={10} fill="currentColor">
                      <rect x="0" y="7" width="3" height="5" rx="0.8" />
                      <rect x="4.5" y="5" width="3" height="7" rx="0.8" />
                      <rect x="9" y="2.8" width="3" height="9.2" rx="0.8" />
                      <rect x="13.5" y="0.5" width="3" height="11.5" rx="0.8" />
                    </svg>
                    <svg viewBox="0 0 16 12" width={14} height={10} fill="currentColor">
                      <path d="M8 9.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zm-3.2-2a4.6 4.6 0 0 1 6.4 0 .75.75 0 0 1-1.06 1.06 3.1 3.1 0 0 0-4.28 0A.75.75 0 0 1 4.8 7.2zm-2.6-2.6a8.2 8.2 0 0 1 11.6 0 .75.75 0 0 1-1.06 1.06 6.7 6.7 0 0 0-9.48 0A.75.75 0 0 1 2.2 4.6z" />
                    </svg>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <div
                        style={{
                          width: 22,
                          height: 11,
                          borderRadius: 3.5,
                          border: dark ? '1px solid rgba(255,255,255,0.45)' : '1px solid rgba(0,0,0,0.35)',
                          padding: 1.5,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          style={{
                            height: '100%',
                            width: '78%',
                            borderRadius: 1.5,
                            backgroundColor: dark ? '#FFFFFF' : '#121519',
                          }}
                        />
                      </div>
                      <div
                        style={{
                          width: 1.5,
                          height: 4,
                          borderRadius: '0 2px 2px 0',
                          backgroundColor: dark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.35)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Chat List Layers (Simultaneous cross-slide) */}
                <div style={{ position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden' }}>
                  <ChatListLayer account={ACCOUNTS[0]} dark={dark} opacity={acc0Opacity} translateY={acc0Y} />
                  <ChatListLayer account={ACCOUNTS[1]} dark={dark} opacity={acc1Opacity} translateY={acc1Y} />
                  <ChatListLayer account={ACCOUNTS[2]} dark={dark} opacity={acc2Opacity} translateY={acc2Y} />
                </div>

                {/* Bottom Floating Navigation Bar Area */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 30 }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: 82,
                      pointerEvents: 'none',
                      background: dark
                        ? 'linear-gradient(to top, rgba(18,19,22,0.92) 22%, rgba(18,19,22,0) 100%)'
                        : 'linear-gradient(to top, rgba(255,255,255,0.92) 22%, rgba(255,255,255,0) 100%)',
                    }}
                  />

                  <div style={{ position: 'relative', padding: '4px 14px 18px' }}>
                    {/* Floating Account Preview Pill */}
                    {previewPillOpacity > 0.01 && (
                      <div
                        style={{
                          position: 'absolute',
                          right: 76,
                          bottom: 'calc(100% + 6px)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          padding: '6px 12px 6px 8px',
                          borderRadius: 9999,
                          backdropFilter: 'blur(20px)',
                          backgroundColor: dark ? 'rgba(29,32,37,0.92)' : 'rgba(255,255,255,0.94)',
                          border: dark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.06)',
                          color: dark ? '#FFFFFF' : '#111827',
                          boxShadow: dark ? '0 12px 32px rgba(0,0,0,0.55)' : '0 12px 30px rgba(0,0,0,0.14)',
                          opacity: previewPillOpacity,
                          transform: `translateY(${(1 - previewPillOpacity) * 8}px) scale(${0.94 + previewPillOpacity * 0.06})`,
                        }}
                      >
                        <div style={{ position: 'relative' }}>
                          <VideoAvatar kind={currentAccount.avatar} size={26} />
                          <span
                            style={{
                              position: 'absolute',
                              bottom: -1,
                              right: -1,
                              width: 9,
                              height: 9,
                              borderRadius: 9999,
                              backgroundColor: currentAccount.accentHex,
                              border: `2px solid ${dark ? '#1D2025' : '#FFFFFF'}`,
                            }}
                          />
                        </div>
                        <div style={{ lineHeight: 1.2 }}>
                          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '-0.01em' }}>
                            {currentAccount.label}
                          </div>
                          <div style={{ fontSize: 9.5, color: dark ? '#9CA3AF' : '#6B7280' }}>
                            {currentAccount.username}
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 3,
                            paddingLeft: 5,
                            borderLeft: `1px solid ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}`,
                          }}
                        >
                          {ACCOUNTS.map((acc, idx) => (
                            <span
                              key={acc.id}
                              style={{
                                width: 4,
                                height: idx === accountIndex ? 8 : 4,
                                borderRadius: 9999,
                                backgroundColor:
                                  idx === accountIndex
                                    ? '#22B157'
                                    : dark
                                      ? 'rgba(255,255,255,0.25)'
                                      : 'rgba(0,0,0,0.2)',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Liquid Glass Floating Nav Pill */}
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: pillHeight,
                        borderRadius: 32,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                        alignItems: 'center',
                        padding: '0 6px',
                        backdropFilter: 'blur(22px)',
                        backgroundColor: dark ? 'rgba(29,32,36,0.88)' : 'rgba(255,255,255,0.88)',
                        border: dark ? '1px solid rgba(255,255,255,0.09)' : '1px solid rgba(0,0,0,0.05)',
                        boxShadow: dark
                          ? '0 10px 30px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.07)'
                          : '0 10px 30px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.95)',
                      }}
                    >
                      {/* Tab 1: Chats (dual overlapping bubble icon) */}
                      <div
                        style={{
                          position: 'relative',
                          height: 42,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <div
                          style={{
                            position: 'absolute',
                            left: 3,
                            right: 3,
                            top: -5 * labelProgress,
                            bottom: -5 * labelProgress,
                            borderRadius: 24,
                            backgroundColor: dark ? '#1F3A2B' : '#DCF3E6',
                          }}
                        />
                        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div style={{ position: 'relative', display: 'flex' }}>
                            <svg
                              viewBox="0 0 24 24"
                              width={chatsIconSize}
                              height={chatsIconSize}
                              style={{ color: activeGreen }}
                            >
                              <defs>
                                <mask id="vTgChatsBackMask">
                                  <rect width="24" height="24" fill="white" />
                                  <path
                                    d="M9.4 4.2C5.4 4.2 2.2 7.0 2.2 10.5C2.2 12.1 2.9 13.5 4.0 14.6C3.9 15.6 3.5 16.5 2.8 17.3C4.1 17.3 5.5 16.8 6.5 16.1C7.4 16.5 8.4 16.7 9.4 16.7C13.4 16.7 16.6 13.9 16.6 10.5C16.6 7.0 13.4 4.2 9.4 4.2Z"
                                    fill="black"
                                    stroke="black"
                                    strokeWidth="2.4"
                                    strokeLinejoin="round"
                                  />
                                </mask>
                              </defs>
                              <path
                                d="M15.6 8.3C12.3 8.3 9.7 10.7 9.7 13.7C9.7 16.7 12.3 19.1 15.6 19.1C16.5 19.1 17.3 18.9 18.1 18.6C18.9 19.1 19.9 19.5 20.9 19.5C20.3 18.9 20.0 18.1 19.9 17.3C20.9 16.3 21.5 15.1 21.5 13.7C21.5 10.7 18.9 8.3 15.6 8.3Z"
                                fill="currentColor"
                                mask="url(#vTgChatsBackMask)"
                              />
                              <path
                                d="M9.4 4.2C5.4 4.2 2.2 7.0 2.2 10.5C2.2 12.1 2.9 13.5 4.0 14.6C3.9 15.6 3.5 16.5 2.8 17.3C4.1 17.3 5.5 16.8 6.5 16.1C7.4 16.5 8.4 16.7 9.4 16.7C13.4 16.7 16.6 13.9 16.6 10.5C16.6 7.0 13.4 4.2 9.4 4.2Z"
                                fill="currentColor"
                              />
                            </svg>
                            {labelProgress < 0.5 && (
                              <span
                                style={{
                                  position: 'absolute',
                                  top: -3,
                                  right: -7,
                                  minWidth: 16,
                                  height: 16,
                                  padding: '0 4px',
                                  borderRadius: 9999,
                                  backgroundColor: '#22B157',
                                  color: '#FFFFFF',
                                  fontSize: 9.5,
                                  fontWeight: 700,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  opacity: 1 - labelProgress * 2,
                                }}
                              >
                                {currentAccount.totalUnreadChats}
                              </span>
                            )}
                          </div>
                          {labelProgress > 0.02 && (
                            <span
                              style={{
                                fontSize: 10.5,
                                fontWeight: 600,
                                lineHeight: 1,
                                marginTop: 2 * labelProgress,
                                height: 11 * labelProgress,
                                opacity: labelProgress,
                                overflow: 'hidden',
                                color: activeGreen,
                              }}
                            >
                              Chats
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Tab 2: Contacts */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <svg viewBox="0 0 24 24" width={iconSize} height={iconSize} fill="none" stroke={inactiveInk} strokeWidth="1.9">
                          <circle cx="12" cy="12" r="8.6" />
                          <circle cx="12" cy="9.7" r="2.7" />
                          <path d="M7.2 17.8c1.1-2.1 2.8-3.1 4.8-3.1s3.7 1 4.8 3.1" strokeLinecap="round" />
                        </svg>
                        {labelProgress > 0.02 && (
                          <span style={{ fontSize: 10.5, fontWeight: 500, lineHeight: 1, marginTop: 2 * labelProgress, height: 11 * labelProgress, opacity: labelProgress, overflow: 'hidden', color: inactiveInk }}>
                            Contacts
                          </span>
                        )}
                      </div>

                      {/* Tab 3: Settings */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <svg viewBox="0 0 24 24" width={iconSize} height={iconSize} fill="none" stroke={inactiveInk} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                        {labelProgress > 0.02 && (
                          <span style={{ fontSize: 10.5, fontWeight: 500, lineHeight: 1, marginTop: 2 * labelProgress, height: 11 * labelProgress, opacity: labelProgress, overflow: 'hidden', color: inactiveInk }}>
                            Settings
                          </span>
                        )}
                      </div>

                      {/* Tab 4: Profile Avatar with Continuous Sequential Vertical Carousel */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <div
                          style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: `scale(${isActivelySwiping || cursorPress ? 1.15 : 1})`,
                          }}
                        >
                          {/* Multi-account indicator ring */}
                          <div
                            style={{
                              position: 'absolute',
                              inset: -2.5,
                              borderRadius: 9999,
                              opacity: isActivelySwiping || cursorPress ? 1 : 0.7,
                              background: `conic-gradient(from 180deg, ${currentAccount.accentHex}, #38bdf8, #f59e0b, ${currentAccount.accentHex})`,
                              padding: 1.5,
                              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                              WebkitMaskComposite: 'xor',
                              maskComposite: 'exclude',
                            }}
                          />
                          {/* Circular tumbler aperture: renders strictly continuous positions 0 -> 1 -> 2 -> 1 -> 0 */}
                          <div
                            style={{
                              position: 'relative',
                              width: avatarSize,
                              height: avatarSize,
                              borderRadius: 9999,
                              overflow: 'hidden',
                            }}
                          >
                            {ACCOUNTS.map((acc, idx) => {
                              const delta = idx - tumblerPos
                              const absD = Math.abs(delta)
                              if (absD >= 1) return null
                              const op = Math.max(0, 1 - absD)
                              const sc = 1 - absD * 0.24
                              const ty = delta * (avatarSize + 2)
                              return (
                                <div
                                  key={acc.id}
                                  style={{
                                    position: 'absolute',
                                    inset: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transform: `translateY(${ty}px) scale(${sc})`,
                                    opacity: op,
                                  }}
                                >
                                  <VideoAvatar kind={acc.avatar} size={avatarSize} />
                                </div>
                              )
                            })}
                          </div>

                          {labelProgress < 0.3 && (
                            <div
                              style={{
                                position: 'absolute',
                                right: -9,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 1.5,
                                opacity: isActivelySwiping ? 1 : 0.48,
                              }}
                            >
                              {[0, 1, 2].map((i) => (
                                <span
                                  key={i}
                                  style={{
                                    width: 3,
                                    height: 3,
                                    borderRadius: 9999,
                                    backgroundColor:
                                      accountIndex === i
                                        ? '#22B157'
                                        : dark
                                          ? 'rgba(255,255,255,0.4)'
                                          : 'rgba(0,0,0,0.3)',
                                    transform: accountIndex === i ? 'scale(1.25)' : 'scale(1)',
                                  }}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                        {labelProgress > 0.02 && (
                          <span style={{ fontSize: 10.5, fontWeight: 500, lineHeight: 1, marginTop: 2 * labelProgress, height: 11 * labelProgress, opacity: labelProgress, overflow: 'hidden', color: inactiveInk }}>
                            Profile
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Home Indicator */}
                  <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 7, marginTop: -8 }}>
                    <div
                      style={{
                        width: 118,
                        height: 4.5,
                        borderRadius: 9999,
                        backgroundColor: dark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.75)',
                      }}
                    />
                  </div>
                </div>

                {/* Translucent Touch Cursor matching welcome messages.mp4 */}
                {cursorOpacity > 0.01 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: avatarX + cursorOffsetX - 23,
                      top: avatarY + cursorOffsetY - 23,
                      zIndex: 40,
                      opacity: cursorOpacity,
                      transform: `scale(${cursorPress ? 0.86 : 1})`,
                      pointerEvents: 'none',
                    }}
                  >
                    {cursorPress && (
                      <div
                        style={{
                          position: 'absolute',
                          inset: -8,
                          borderRadius: 9999,
                          backgroundColor: 'rgba(254, 243, 199, 0.28)',
                        }}
                      />
                    )}
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 9999,
                        border: '1.5px solid rgba(255, 255, 255, 0.85)',
                        background:
                          'radial-gradient(circle at 38% 35%, rgba(255,252,240,0.78) 0%, rgba(242,224,185,0.56) 100%)',
                        boxShadow:
                          '0 6px 22px rgba(0,0,0,0.24), inset 0 1px 3px rgba(255,255,255,0.85)',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
