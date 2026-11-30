export type AvatarKind =
  | 'archived'
  | 'maya-lin'
  | 'design-hub'
  | 'cinema-chat'
  | 'hiking-club'
  | 'pixel-craft'
  | 'city-cyclists'
  | 'desk-setups'
  | 'saved'
  | 'tg-design'
  | 'frontend'
  | 'product-core'
  | 'figma'
  | 'client'
  | 'ux-notes'
  | 'film-club'
  | 'tech-daily'
  | 'motion'
  | 'indie-vault'
  | 'music-fx'
  | 'acc-personal'
  | 'acc-work'
  | 'acc-media'

export interface ChatItem {
  id: string
  title: string
  subtitle: string
  senderPrefix?: string
  senderPrefixGreen?: boolean
  subtitleHighlight?: string
  time: string
  unread?: number
  unreadActive?: boolean
  muted?: boolean
  verified?: boolean
  avatar: AvatarKind
  subtitleIcon?: 'photo' | 'video' | 'sticker'
}

export interface TelegramAccount {
  id: string
  label: string
  fullName: string
  username: string
  avatar: AvatarKind
  accentHex: string
  totalUnreadChats: number
  chats: ChatItem[]
}

export const ACCOUNTS: TelegramAccount[] = [
  {
    id: 'personal',
    label: 'Personal',
    fullName: "G'avsiddin",
    username: '@GavsiddinBoy',
    avatar: 'acc-personal',
    accentHex: '#22B157',
    totalUnreadChats: 6,
    chats: [
      {
        id: 'archived',
        title: 'Archived Chats',
        subtitle: 'Book Club, Weekend Trips, Newsletter...',
        time: '',
        unread: 4,
        avatar: 'archived',
      },
      {
        id: 'maya-lin',
        title: 'Maya Lin',
        subtitle: 'Did you see the new floating tab bar concept?',
        time: '13:30',
        unread: 1,
        verified: true,
        avatar: 'maya-lin',
      },
      {
        id: 'design-hub',
        title: 'Product Design Hub',
        subtitle: '#showcase  Motion curves for mobile nav...',
        time: '13:27',
        unread: 12,
        muted: true,
        avatar: 'design-hub',
      },
      {
        id: 'cinema-chat',
        title: 'Cinema Chat',
        subtitle: 'Odysseus survived all that just to get a 3.5...',
        time: '13:24',
        unread: 2,
        verified: true,
        muted: true,
        avatar: 'cinema-chat',
      },
      {
        id: 'hiking-club',
        title: 'Weekend Hiking Crew',
        senderPrefix: 'Sam:',
        senderPrefixGreen: true,
        subtitle: 'Trail map pinned for Saturday 8:00 AM',
        time: '13:17',
        unread: 3,
        muted: true,
        avatar: 'hiking-club',
      },
      {
        id: 'pixel-craft',
        title: 'Pixel Craft Club',
        subtitle: 'New icon pack v3.4 exported in SVG',
        time: '13:09',
        unread: 4,
        muted: true,
        avatar: 'pixel-craft',
      },
      {
        id: 'city-cyclists',
        title: 'City Cyclists',
        subtitle: 'Evening ride starts near Golden Gate Park...',
        time: 'Sat',
        muted: true,
        avatar: 'city-cyclists',
      },
      {
        id: 'desk-setups',
        title: 'Minimalist Setups',
        subtitle: 'Desk check: 34" ultrawide + warm key light',
        time: 'Fri',
        muted: true,
        avatar: 'desk-setups',
      },
      {
        id: 'saved-personal',
        title: 'Saved Messages',
        subtitle: 'telegram-nav-concept.mp4',
        subtitleHighlight: 'telegram-nav-concept.mp4',
        time: 'Fri',
        avatar: 'saved',
      },
    ],
  },
  {
    id: 'work',
    label: 'Work Studio',
    fullName: 'Studio Craft',
    username: '@studio_craft',
    avatar: 'acc-work',
    accentHex: '#0EA5E9',
    totalUnreadChats: 3,
    chats: [
      {
        id: 'tg-design',
        title: 'Telegram Design Lab',
        subtitle: 'Liquid Glass nav bar prototype ready 🔥',
        time: '13:34',
        unread: 3,
        unreadActive: true,
        verified: true,
        avatar: 'tg-design',
      },
      {
        id: 'frontend',
        title: 'Frontend Engineering',
        senderPrefix: 'Liam:',
        senderPrefixGreen: true,
        subtitle: 'Spring physics tuned to 60fps smooth',
        time: '13:18',
        unread: 5,
        unreadActive: true,
        avatar: 'frontend',
      },
      {
        id: 'product-core',
        title: 'Core Product Team',
        senderPrefix: 'Elena:',
        senderPrefixGreen: true,
        subtitle: 'Swipe up/down account switch approved!',
        time: '12:45',
        unread: 2,
        unreadActive: true,
        avatar: 'product-core',
      },
      {
        id: 'figma',
        title: 'Figma Component Sync',
        subtitle: 'Bottom bar height reduced to 54dp (no titles)',
        time: '11:20',
        muted: true,
        avatar: 'figma',
      },
      {
        id: 'client',
        title: 'iOS Prototype Review',
        subtitle: 'Photo • New gesture demo screen',
        subtitleIcon: 'photo',
        time: '10:05',
        avatar: 'client',
      },
      {
        id: 'ux-notes',
        title: 'UX Research Notes',
        subtitle: 'Google-style avatar swipe feels effortless',
        time: 'Yesterday',
        muted: true,
        avatar: 'ux-notes',
      },
      {
        id: 'saved-work',
        title: 'Saved Messages',
        subtitle: 'gesture-specs-v2.fig',
        subtitleHighlight: 'gesture-specs-v2.fig',
        time: 'Tue',
        avatar: 'saved',
      },
    ],
  },
  {
    id: 'media',
    label: 'Media Hub',
    fullName: 'Orbit Media',
    username: '@orbit_media',
    avatar: 'acc-media',
    accentHex: '#F97316',
    totalUnreadChats: 4,
    chats: [
      {
        id: 'film-club',
        title: 'Film Club Official',
        senderPrefix: 'Lena:',
        senderPrefixGreen: true,
        subtitle: 'that third act was INSANE bro really...',
        time: '13:31',
        unread: 4,
        unreadActive: true,
        verified: true,
        avatar: 'film-club',
      },
      {
        id: 'tech-daily',
        title: 'Tech Digest Daily',
        subtitle: 'iOS & Android Liquid Glass UI breakdown',
        time: '12:52',
        unread: 8,
        verified: true,
        muted: true,
        avatar: 'tech-daily',
      },
      {
        id: 'motion',
        title: 'Motion & Micro-UX',
        subtitle: 'Video message • 0:14',
        subtitleIcon: 'video',
        time: '12:10',
        unread: 1,
        unreadActive: true,
        avatar: 'motion',
      },
      {
        id: 'indie-vault',
        title: 'Indie Cinema Vault',
        subtitle: 'New 4K director commentary uploaded',
        time: '11:04',
        unread: 19,
        muted: true,
        avatar: 'indie-vault',
      },
      {
        id: 'music-fx',
        title: 'Sound & Haptics Pack',
        subtitle: 'Sticker • ✨',
        subtitleIcon: 'sticker',
        time: 'Yesterday',
        muted: true,
        avatar: 'music-fx',
      },
      {
        id: 'saved-media',
        title: 'Saved Messages',
        subtitle: 'studio-grade-lut.cube',
        subtitleHighlight: 'studio-grade-lut.cube',
        time: 'Mon',
        avatar: 'saved',
      },
    ],
  },
]
