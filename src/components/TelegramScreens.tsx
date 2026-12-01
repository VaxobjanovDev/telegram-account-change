import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, Check, Lock, MoreVertical, Palette, Bell, Search, Shield, Smartphone, UserPlus, VolumeX, X } from 'lucide-react'
import { ACCOUNTS, ChatItem, TelegramAccount } from '../data/accounts'
import { ChatAvatar } from './ChatAvatar'
import { NavTab } from './FloatingNavBar'

interface TelegramScreensProps {
  dark: boolean
  activeTab: NavTab
  account: TelegramAccount
  accountIndex: number
  switchDirection: 'up' | 'down'
  onSelectAccountDirect: (idx: number) => void
  onToggleDark: () => void
  onUserInteraction?: () => void
}

const VerifiedBadge: React.FC = () => (
  <span className="inline-flex items-center justify-center w-[15px] h-[15px] rounded-full bg-[#24B35E] text-white shrink-0 ml-1">
    <Check className="w-[10px] h-[10px]" strokeWidth={3.2} />
  </span>
)

const ChatRow: React.FC<{ chat: ChatItem; dark: boolean }> = ({ chat, dark }) => {
  const isArchived = chat.id === 'archived'
  return (
    <div
      className={`flex items-center gap-[12px] px-[14px] py-[7px] transition-colors cursor-pointer ${
        dark ? 'hover:bg-white/[0.04]' : 'hover:bg-black/[0.025]'
      }`}
    >
      <ChatAvatar kind={chat.avatar} size={49} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center min-w-0">
            <span
              className={`tg-font text-[14.5px] font-semibold truncate tracking-[-0.01em] ${
                dark ? 'text-[#F3F4F6]' : 'text-[#121519]'
              }`}
            >
              {chat.title}
            </span>
            {chat.verified && <VerifiedBadge />}
            {chat.muted && (
              <VolumeX
                className={`w-[13px] h-[13px] ml-1.5 shrink-0 ${
                  dark ? 'text-[#6E7681]' : 'text-[#A0A6AE]'
                }`}
                strokeWidth={2}
              />
            )}
          </div>

          {chat.time && (
            <span
              className={`tg-font text-[11px] shrink-0 tabular-nums ${
                dark ? 'text-[#7F8790]' : 'text-[#8C939C]'
              }`}
            >
              {chat.time}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mt-[1.5px]">
          <div
            className={`tg-font text-[13px] truncate flex items-center gap-1 ${
              dark ? 'text-[#8E96A0]' : 'text-[#777E87]'
            }`}
          >
            {chat.subtitleIcon === 'phone' && <span className="text-[11px]">📞</span>}
            {chat.subtitleIcon === 'photo' && (
              <span className="inline-block w-[12px] h-[12px] rounded-[2px] bg-emerald-500/25 border border-emerald-500/40 shrink-0" />
            )}
            {chat.subtitleIcon === 'video' && (
              <span className="inline-flex items-center justify-center w-[13px] h-[13px] rounded-full bg-neutral-400/30 text-[8px] shrink-0">
                ▶
              </span>
            )}
            {chat.senderPrefix && (
              <span
                className={
                  chat.senderPrefixGreen
                    ? dark
                      ? 'text-[#36C96E] font-medium'
                      : 'text-[#1DA353] font-medium'
                    : ''
                }
              >
                {chat.senderPrefix}
              </span>
            )}
            <span
              className={`truncate ${
                chat.subtitleHighlight
                  ? dark
                    ? 'text-[#36C96E]'
                    : 'text-[#1DA353]'
                  : ''
              }`}
            >
              {chat.subtitle}
            </span>
          </div>

          {chat.unread !== undefined && chat.unread > 0 && (
            <span
              className={`tg-font shrink-0 min-w-[20px] h-[20px] px-[6px] rounded-full text-[11px] font-semibold flex items-center justify-center tabular-nums ${
                chat.unreadActive
                  ? 'bg-[#22B157] text-white'
                  : isArchived || chat.muted || !chat.unreadActive
                    ? dark
                      ? 'bg-[#3C4249] text-[#E5E7EB]'
                      : 'bg-[#B7BFC5] text-white'
                    : 'bg-[#22B157] text-white'
              }`}
            >
              {chat.unread}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export const TelegramScreens: React.FC<TelegramScreensProps> = ({
  dark,
  activeTab,
  account,
  accountIndex,
  switchDirection,
  onSelectAccountDirect,
  onToggleDark,
  onUserInteraction,
}) => {
  const slideOffset = switchDirection === 'up' ? 22 : -22
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    setSearchOpen(false)
    setSearchQuery('')
  }, [account.id, activeTab])

  const visibleChats =
    searchOpen && searchQuery.trim()
      ? account.chats.filter(
          (c) =>
            c.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            c.subtitle.toLowerCase().includes(searchQuery.trim().toLowerCase()),
        )
      : account.chats

  return (
    <div className="relative flex-1 min-h-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={`${account.id}-${activeTab}`}
          initial={{ opacity: 0, y: slideOffset, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -slideOffset * 0.65, scale: 0.99 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex flex-col"
        >
          {activeTab === 'chats' && (
            <>
              {/* Top App Bar matching native Telegram */}
              <div className="flex items-center justify-between px-[16px] pt-[6px] pb-[8px] shrink-0">
                <span
                  className={`tg-font text-[20px] font-bold tracking-[-0.02em] ${
                    dark ? 'text-white' : 'text-[#1BA854]'
                  }`}
                >
                  Telegram
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      onUserInteraction?.()
                      setSearchOpen((v) => {
                        if (v) setSearchQuery('')
                        return !v
                      })
                    }}
                    title="Search Chats"
                    aria-label="Search Chats"
                    className={`w-[32px] h-[32px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      searchOpen
                        ? dark
                          ? 'bg-white/12 text-white'
                          : 'bg-black/[0.07] text-[#121519]'
                        : dark
                          ? 'text-neutral-200 hover:bg-white/10'
                          : 'text-neutral-800 hover:bg-black/5'
                    }`}
                  >
                    <Search className="w-[18px] h-[18px]" strokeWidth={2} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onUserInteraction?.()
                      onToggleDark()
                    }}
                    title="Toggle Light / Dark theme"
                    className={`w-[30px] h-[32px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      dark ? 'text-neutral-200 hover:bg-white/10' : 'text-neutral-800 hover:bg-black/5'
                    }`}
                  >
                    <MoreVertical className="w-[18px] h-[18px]" />
                  </button>
                </div>
              </div>

              {/* Expandable Search Bar (hidden by default like native Telegram) */}
              <AnimatePresence initial={false}>
                {searchOpen && (
                  <motion.div
                    key="chats-search-drawer"
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginBottom: 6 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.18 }}
                    className="px-[14px] shrink-0 overflow-hidden"
                  >
                    <div
                      className={`h-[38px] rounded-full flex items-center gap-2 px-3.5 border ${
                        dark
                          ? 'bg-[#222428] border-white/[0.07] text-white'
                          : 'bg-[#F2F3F5] border-black/[0.04] text-[#121519]'
                      }`}
                    >
                      <Search
                        className={`w-[15px] h-[15px] shrink-0 ${
                          dark ? 'text-[#8E959E]' : 'text-[#7E858E]'
                        }`}
                        strokeWidth={2}
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search Chats"
                        autoFocus
                        className={`tg-font flex-1 min-w-0 bg-transparent text-[13.5px] outline-none ${
                          dark
                            ? 'text-white placeholder:text-[#8E959E]'
                            : 'text-[#121519] placeholder:text-[#7E858E]'
                        }`}
                      />
                      <button
                        type="button"
                        aria-label="Close search"
                        onClick={() => {
                          setSearchQuery('')
                          setSearchOpen(false)
                        }}
                        className={`p-0.5 rounded-full cursor-pointer ${
                          dark
                            ? 'text-neutral-400 hover:bg-white/10'
                            : 'text-neutral-500 hover:bg-black/5'
                        }`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scrollable Chats List */}
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-[86px]">
                {visibleChats.map((chat) => (
                  <ChatRow key={chat.id} chat={chat} dark={dark} />
                ))}
              </div>

              {/* Floating Action Buttons (Camera + Green New Chat) matching screenshot */}
              <div className="absolute right-[14px] bottom-[82px] flex flex-col items-center gap-[10px] z-20 pointer-events-none">
                <div
                  className={`w-[42px] h-[42px] rounded-full flex items-center justify-center border ${
                    dark
                      ? 'bg-[#25282E]/95 border-white/10 text-neutral-100 shadow-[0_6px_18px_rgba(0,0,0,0.45)]'
                      : 'bg-white/95 border-black/[0.06] text-neutral-800 shadow-[0_6px_18px_rgba(0,0,0,0.14)]'
                  }`}
                >
                  <Camera className="w-[19px] h-[19px]" strokeWidth={1.9} />
                </div>
                <div className="w-[50px] h-[50px] rounded-full bg-[#22B157] text-white flex items-center justify-center shadow-[0_8px_22px_rgba(34,177,87,0.38)]">
                  <svg viewBox="0 0 24 24" className="w-[23px] h-[23px]" fill="currentColor">
                    <path d="M12 3.5c-4.95 0-8.95 3.6-8.95 8.05 0 1.93.75 3.7 2.02 5.1-.16 1.32-.69 2.48-1.48 3.4-.17.2-.03.51.23.51 1.6 0 3.1-.53 4.25-1.3 1.2.4 2.5.62 3.93.62 4.95 0 8.95-3.6 8.95-8.05S16.95 3.5 12 3.5z" />
                    <path d="M12 8.2v6.6M8.7 11.5h6.6" stroke="#22B157" strokeWidth="2.1" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </>
          )}

          {activeTab === 'contacts' && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex items-center justify-between px-[16px] pt-[6px] pb-[10px]">
                <span className={`tg-font text-[20px] font-bold ${dark ? 'text-white' : 'text-[#1BA854]'}`}>
                  Contacts
                </span>
                <UserPlus className={`w-[18px] h-[18px] ${dark ? 'text-neutral-300' : 'text-neutral-700'}`} />
              </div>
              <div className="px-[14px] pb-[10px]">
                <div
                  className={`h-[38px] rounded-full flex items-center gap-2.5 px-3.5 ${
                    dark ? 'bg-[#222428] text-[#8E959E]' : 'bg-[#F2F3F5] text-[#7E858E]'
                  }`}
                >
                  <Search className="w-[15px] h-[15px]" />
                  <span className="tg-font text-[13.5px]">Search Contacts</span>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar pb-[86px]">
                {account.contacts.map((contact) => (
                  <div key={contact.id} className="flex items-center gap-3 px-[14px] py-[8px]">
                    <div
                      className={`w-[44px] h-[44px] rounded-full bg-gradient-to-br ${contact.gradient} text-white font-bold text-[13px] flex items-center justify-center shrink-0`}
                    >
                      {contact.initials}
                    </div>
                    <div className="min-w-0">
                      <div className={`tg-font text-[14.5px] font-semibold truncate ${dark ? 'text-white' : 'text-neutral-900'}`}>
                        {contact.name}
                      </div>
                      <div
                        className={`tg-font text-[12px] ${
                          contact.online
                            ? 'text-[#22B157] font-medium'
                            : dark
                              ? 'text-neutral-400'
                              : 'text-neutral-500'
                        }`}
                      >
                        {contact.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex items-center justify-between px-[16px] pt-[6px] pb-[10px]">
                <span className={`tg-font text-[20px] font-bold ${dark ? 'text-white' : 'text-[#1BA854]'}`}>
                  Settings
                </span>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar px-[14px] pb-[86px] space-y-3">
                <div
                  className={`p-3.5 rounded-2xl flex items-center gap-3 ${
                    dark ? 'bg-[#1D2024]' : 'bg-[#F4F6F8]'
                  }`}
                >
                  <ChatAvatar kind={account.avatar} size={50} />
                  <div className="min-w-0">
                    <div className={`tg-font text-[15px] font-bold truncate ${dark ? 'text-white' : 'text-neutral-900'}`}>
                      {account.fullName}
                    </div>
                    <div className={`tg-font text-[12px] ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {account.phone} • {account.username}
                    </div>
                  </div>
                </div>

                {[
                  { icon: Bell, label: 'Notifications and Sounds', sub: 'All chats muted in channels', color: 'bg-rose-500' },
                  { icon: Lock, label: 'Privacy and Security', sub: 'Passcode, 2FA enabled', color: 'bg-emerald-500' },
                  { icon: Palette, label: 'Appearance', sub: dark ? 'Night Mode active' : 'Emerald Light theme', color: 'bg-sky-500', action: onToggleDark },
                  { icon: Smartphone, label: 'Devices', sub: 'iPhone 17 Pro • Active now', color: 'bg-amber-500' },
                  { icon: Shield, label: 'Gesture Switcher', sub: 'Swipe avatar up/down enabled', color: 'bg-indigo-500' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onUserInteraction?.()
                      item.action?.()
                    }}
                    className={`w-full p-3 rounded-2xl flex items-center gap-3 text-left transition-colors cursor-pointer ${
                      dark ? 'bg-[#1D2024] hover:bg-[#25292E]' : 'bg-[#F4F6F8] hover:bg-[#ECEFF2]'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl ${item.color} text-white flex items-center justify-center shrink-0`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`tg-font text-[13.5px] font-semibold ${dark ? 'text-white' : 'text-neutral-900'}`}>
                        {item.label}
                      </div>
                      <div className={`tg-font text-[11px] truncate ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                        {item.sub}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex items-center justify-between px-[16px] pt-[6px] pb-[8px]">
                <span className={`tg-font text-[20px] font-bold ${dark ? 'text-white' : 'text-[#1BA854]'}`}>
                  Profile
                </span>
                <span className={`tg-font text-[11px] font-medium ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  {accountIndex + 1} of {ACCOUNTS.length}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar px-[14px] pb-[86px]">
                {/* Profile Hero Card */}
                <div className="flex flex-col items-center text-center py-4">
                  <div className="relative">
                    <ChatAvatar kind={account.avatar} size={78} />
                    <span
                      className="absolute bottom-0.5 right-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center bg-[#22B157] text-white"
                      style={{ borderColor: dark ? '#121316' : '#FFFFFF' }}
                    >
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                  </div>
                  <h3 className={`tg-font text-[18px] font-bold mt-2.5 ${dark ? 'text-white' : 'text-neutral-900'}`}>
                    {account.fullName}
                  </h3>
                  <p className={`tg-font text-[12.5px] ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    {account.phone} • {account.username}
                  </p>
                  <p className={`tg-font text-[11.5px] mt-1 ${dark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {account.bio}
                  </p>
                </div>

                {/* Switch Accounts List */}
                <div className="mt-2">
                  <div className={`tg-font text-[11px] font-semibold uppercase tracking-wider px-2 pb-2 ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    Connected Accounts (or Swipe Avatar ↑↓)
                  </div>
                  <div className="space-y-2">
                    {ACCOUNTS.map((acc, idx) => {
                      const active = idx === accountIndex
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => {
                            onUserInteraction?.()
                            onSelectAccountDirect(idx)
                          }}
                          className={`w-full p-2.5 rounded-2xl flex items-center gap-3 text-left transition-all cursor-pointer border ${
                            active
                              ? dark
                                ? 'bg-[#1F3A2B]/80 border-emerald-500/40'
                                : 'bg-[#E6F7ED] border-emerald-500/35'
                              : dark
                                ? 'bg-[#1D2024] border-transparent hover:bg-[#24282D]'
                                : 'bg-[#F4F6F8] border-transparent hover:bg-[#EBEEF2]'
                          }`}
                        >
                          <ChatAvatar kind={acc.avatar} size={38} />
                          <div className="min-w-0 flex-1">
                            <div className={`tg-font text-[13.5px] font-semibold flex items-center gap-1.5 ${dark ? 'text-white' : 'text-neutral-900'}`}>
                              <span>{acc.label}</span>
                              {active && (
                                <span className="text-[10px] font-bold text-[#22B157]">• Active</span>
                              )}
                            </div>
                            <div className={`tg-font text-[11.5px] ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                              {acc.username}
                            </div>
                          </div>
                          {acc.totalUnreadChats > 0 && (
                            <span className="tg-font text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#22B157] text-white">
                              {acc.totalUnreadChats}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
