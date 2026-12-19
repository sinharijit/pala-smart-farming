import { useTranslation } from 'react-i18next'
import {
  Sprout,
  LayoutDashboard,
  MessageSquare,
  CloudSun,
  BookOpen,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  User,
} from 'lucide-react'

export default function Sidebar({
  open,
  onToggle,
  user,
  onOpenProfile,
  onLogout,
  activeTab,
  onSelectTab,
}) {
  const { t, i18n } = useTranslation()

  const navItems = [
    {
      id: 'dashboard',
      icon: LayoutDashboard,
      label:
        i18n.language === 'bn'
          ? 'ড্যাশবোর্ড'
          : i18n.language === 'hi'
          ? 'डैशबोर्ड'
          : 'Dashboard',
    },
    {
      id: 'chat',
      icon: MessageSquare,
      label:
        i18n.language === 'bn'
          ? 'এআই সহায়ক'
          : i18n.language === 'hi'
          ? 'एआई सहायक'
          : 'AI Assistant',
    },
    {
      id: 'weather',
      icon: CloudSun,
      label:
        i18n.language === 'bn'
          ? 'আবহাওয়া সতর্কতা'
          : i18n.language === 'hi'
          ? 'मौसम चेतावनी'
          : 'Weather Alerts',
    },
    {
      id: 'library',
      icon: BookOpen,
      label:
        i18n.language === 'bn'
          ? 'ফসল তথ্যভাণ্ডার'
          : i18n.language === 'hi'
          ? 'फसल पुस्तकालय'
          : 'Crop Library',
    },
  ]

  const initials = (user?.name || 'F')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <aside
      className={`fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-white/10 bg-[#0b1812]/55 backdrop-blur-xl transition-all duration-300 ease-in-out ${
        open ? 'w-64' : 'w-[72px]'
      }`}
    >
      {/* Top: Brand + Collapse/Expand Toggle */}
      <div
        className={`flex items-center border-b border-white/10 px-3.5 py-4 ${
          open ? 'justify-between' : 'justify-center'
        }`}
      >
        {open && (
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-600/75 text-white shadow-sm">
              <Sprout className="h-5 w-5" />
            </div>
            <div className="truncate">
              <h1 className="truncate text-base font-bold leading-tight text-white">
                {t('appName')}
              </h1>
              <p className="truncate text-[10px] text-emerald-300/80">
                Smart Farm AI
              </p>
            </div>
          </div>
        )}

        <button
          onClick={onToggle}
          title={open ? 'Collapse sidebar' : 'Expand sidebar'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          {open ? (
            <PanelLeftClose className="h-4 w-4" />
          ) : (
            <PanelLeftOpen className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Middle: Navigation Menu Tabs */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              title={!open ? item.label : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-emerald-600/35 text-emerald-200 ring-1 ring-emerald-400/30'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              } ${!open ? 'justify-center px-0' : ''}`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {open && <span className="truncate">{item.label}</span>}
            </button>
          )
        })}
      </nav>

      {/* Bottom: Farmer Profile DP + Logout */}
      <div className="space-y-2 border-t border-white/10 p-3">
        {/* Clickable Farmer Profile DP */}
        <button
          onClick={onOpenProfile}
          title={
            i18n.language === 'bn'
              ? 'কৃষক প্রোফাইল খুলুন'
              : i18n.language === 'hi'
              ? 'किसान प्रोफ़ाइल खोलें'
              : 'Open Farmer Profile'
          }
          className={`flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2 text-left transition hover:border-emerald-400/40 hover:bg-emerald-600/20 ${
            !open ? 'justify-center p-1.5' : ''
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-xs font-bold text-white shadow-md ring-2 ring-emerald-400/30">
            {initials || <User className="h-4 w-4" />}
          </div>
          {open && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name || 'Farmer'}
              </p>
              <p className="truncate text-[11px] text-emerald-300/80">
                {user?.phone || 'View Profile'}
              </p>
            </div>
          )}
        </button>

        {/* Logout Button at the Very Bottom */}
        <button
          onClick={onLogout}
          title="Logout"
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-red-300/90 transition hover:bg-red-500/20 hover:text-red-200 ${
            !open ? 'justify-center px-0' : ''
          }`}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {open && (
            <span>
              {i18n.language === 'bn'
                ? 'লগআউট'
                : i18n.language === 'hi'
                ? 'लॉगआउट'
                : 'Logout'}
            </span>
          )}
        </button>
      </div>
    </aside>
  )
}