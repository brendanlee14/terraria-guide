import { NavLink } from 'react-router-dom'

const sections = [
  { path: '/first-day', label: 'First Day', icon: '🌅' },
  { path: '/progression', label: 'Classes', icon: '⚔️' },
  { path: '/crafting', label: 'Crafting', icon: '🔨' },
  { path: '/biomes', label: 'Biomes', icon: '🌍' },
  { path: '/resources', label: 'Mining', icon: '⛏️' },
  { path: '/bosses', label: 'Bosses', icon: '👁️' },
  { path: '/building', label: 'Building', icon: '🏠' },
  { path: '/hardmode', label: 'Hardmode', icon: '💀' },
  { path: '/chat', label: 'Ask Expert', icon: '💬' },
]

interface SidebarProps {
  onClose?: () => void
}

export default function Sidebar({ onClose }: SidebarProps) {
  return (
    <nav className="flex flex-col h-full">
      <div className="px-4 py-5 border-b border-terraria-border">
        <h1 className="font-pixel text-terraria-accent text-xs leading-relaxed">
          Terraria<br />Guide
        </h1>
      </div>
      <ul className="flex-1 overflow-y-auto py-2">
        {sections.map((s) => (
          <li key={s.path}>
            <NavLink
              to={s.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-terraria-panel text-terraria-accent border-r-2 border-terraria-accent'
                    : 'text-terraria-text hover:bg-terraria-panel hover:text-terraria-accent'
                } ${s.path === '/chat' ? 'mt-2 border-t border-terraria-border' : ''}`
              }
            >
              <span className="text-lg">{s.icon}</span>
              <span className={s.path === '/chat' ? 'font-semibold' : ''}>{s.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="px-4 py-3 border-t border-terraria-border">
        <p className="text-terraria-muted text-xs">v1.4.4 · Labor of Love</p>
      </div>
    </nav>
  )
}
