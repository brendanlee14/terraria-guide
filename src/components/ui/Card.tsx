import { type ReactNode } from 'react'

interface CardProps {
  title?: string
  children: ReactNode
  className?: string
  accent?: 'gold' | 'green' | 'red' | 'blue' | 'purple'
}

const accentBorder: Record<string, string> = {
  gold: 'border-l-terraria-accent',
  green: 'border-l-terraria-green',
  red: 'border-l-terraria-red',
  blue: 'border-l-terraria-blue',
  purple: 'border-l-terraria-purple',
}

export default function Card({ title, children, className = '', accent }: CardProps) {
  return (
    <div
      className={`bg-terraria-surface rounded-lg border border-terraria-border p-4 ${
        accent ? `border-l-4 ${accentBorder[accent]}` : ''
      } ${className}`}
    >
      {title && (
        <h3 className="font-pixel text-terraria-accent text-xs mb-3 leading-relaxed">{title}</h3>
      )}
      <div className="text-terraria-text text-sm leading-relaxed">{children}</div>
    </div>
  )
}
