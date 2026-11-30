# Telegram Account Switching — Liquid Glass Nav Bar

<div align="center">

**A cinematic showcase of multi-account switching in Telegram with a Liquid Glass floating navigation bar and vertical avatar swipe gestures.**

[Live Demo](#getting-started) · [Video Generation](#-video-studio) · [Tech Stack](#-tech-stack)

</div>

---

## ✨ Features

- **Liquid Glass Navigation Bar** — Frosted glass floating pill with blur, transparency and smooth spring animations
- **Vertical Avatar Swipe** — Drag up/down on the avatar to seamlessly switch between accounts (continuous tumbler carousel)
- **3 Accounts** — Personal (`@GavsiddinBoy`), Work Studio (`@studio_craft`), Media Hub (`@orbit_media`)
- **Light & Dark Themes** — Full theme support with matching status bar, backgrounds and accent colors
- **Cinematic Promo Mode** — Auto-playing choreography: zoom into nav bar → hide titles → swipe through all accounts → zoom out
- **Interactive Mode** — Manual avatar drag with spring physics and haptic-style feedback
- **Zero Flash/Jump** — Continuous tumbler position prevents avatar flickering during transitions
- **Razor-Sharp at All Zoom Levels** — Pure CSS `zoom` instead of `transform: scale()` for native high-DPI rasterization

## 📸 Preview

| Light Mode | Dark Mode |
|:---:|:---:|
| Personal account with Liquid Glass nav | Same flow with dark theme |

## 🏗 Project Structure

```
telegram-acc/
├── src/
│   ├── App.tsx                        # Main app — cinema mode, zoom choreography
│   ├── main.tsx                       # Entry point
│   ├── index.css                      # Global styles + Tailwind
│   ├── components/
│   │   ├── FloatingNavBar.tsx         # Liquid Glass pill + avatar tumbler
│   │   ├── PhoneMockup.tsx            # iPhone-style device frame
│   │   ├── ChatAvatar.tsx             # Avatar rendering (gradients, icons)
│   │   └── TelegramScreens.tsx        # Chat list, contacts, settings screens
│   ├── data/
│   │   └── accounts.ts               # 3 account definitions with chats & contacts
│   └── hooks/
│       └── useDemoChoreography.ts     # 14s promo loop timing & state machine
├── video-studio/                      # Remotion project for MP4 generation
│   ├── src/
│   │   ├── Root.tsx                   # Composition registry (Light + Dark)
│   │   ├── TelegramSwipeShowcase.tsx  # Video composition with frame-based animation
│   │   ├── VideoAvatars.tsx           # Avatar components for video rendering
│   │   └── accounts.ts               # Shared account data
│   ├── remotion.config.ts
│   └── package.json
├── public/
│   └── personal-avatar.jpg
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20.x
- **npm** ≥ 9.x

### Install & Run

```bash
# Clone the repository
git clone https://github.com/VaxobjanovDev/telegram-account-change.git
cd telegram-account-change

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Controls

| Key / Button | Action |
|:---|:---|
| `H` | Toggle controls panel |
| `D` | Toggle Light / Dark theme |
| Drag avatar ↕ | Switch accounts (Interactive mode) |
| Promo Demo | Auto-plays cinematic zoom + swipe loop |

## 🎬 Video Studio

Generate high-quality 1920×1920 60fps MP4 showcase videos using [Remotion](https://remotion.dev).

```bash
cd video-studio

# Install dependencies
npm install

# Preview in Remotion Studio
npm run dev

# Render Light mode video
npx remotion render TelegramSwipeLight ../out/telegram-swipe-light.mp4 \
  --image-format=png \
  --pixel-format=yuv420p \
  --crf=12 \
  --x264-preset=slow

# Render Dark mode video
npx remotion render TelegramSwipeDark ../out/telegram-swipe-dark.mp4 \
  --image-format=png \
  --pixel-format=yuv420p \
  --crf=12 \
  --x264-preset=slow
```

**Video specs:** 1920×1920, 60fps, 14 seconds, H.264, yuv420p, ~12 Mbps

## 🛠 Tech Stack

| Layer | Technology |
|:---|:---|
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS 4 |
| **Animation** | Framer Motion 14 |
| **Icons** | Lucide React |
| **Video** | Remotion 4 |

## 🔑 Key Technical Decisions

### Why CSS `zoom` instead of `transform: scale()`?

Chromium rasterizes elements at their native 1× size when using `transform: scale()`, then upscales the bitmap — causing visible blur at higher zoom levels. CSS `zoom` forces the browser to re-rasterize at the target resolution, keeping text and icons pixel-perfect at any zoom level.

### Continuous Tumbler Carousel

Instead of discrete account index switching (which causes avatar flash/jump), the navigation uses a continuous floating-point `tumblerPos` (0 → 1 → 2 → 1 → 0) where each account's opacity and position is computed from its distance to the current position. This creates perfectly smooth, interruption-free transitions.

## 📄 License

ISC

---

<div align="center">

**Built with ❤️ by [VaxobjanovDev](https://github.com/VaxobjanovDev)**

</div>
