import { useLocation } from 'react-router-dom'

const titles: Record<string, string> = {
  '/first-day': 'First Day Survival',
  '/progression': 'Character & Classes',
  '/crafting': 'Essential Crafting',
  '/biomes': 'Biomes',
  '/resources': 'Mining & Resources',
  '/bosses': 'Boss Guide',
  '/building': 'Building & Housing',
  '/hardmode': 'Hardmode & Beyond',
  '/chat': 'Ask a Terraria Expert',
}

interface TopBarProps {
  onMenuOpen: () => void
  isOnline: boolean
}

export default function TopBar({ onMenuOpen, isOnline }: TopBarProps) {
  const { pathname } = useLocation()
  const title = titles[pathname] ?? 'Terraria Guide'

  return (
    <header className="lg:hidden flex items-center gap-3 px-4 py-3 bg-terraria-surface border-b border-terraria-border">
      <button
        onClick={onMenuOpen}
        aria-label="Open menu"
        className="text-terraria-text hover:text-terraria-accent transition-colors p-1"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <span className="font-pixel text-terraria-accent text-xs">{title}</span>
      {!isOnline && (
        <span className="ml-auto flex items-center gap-1 text-terraria-muted text-xs">
          <span className="w-2 h-2 rounded-full bg-terraria-red inline-block" />
          offline
        </span>
      )}
    </header>
  )
}
