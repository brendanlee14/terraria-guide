import { type ReactNode } from 'react'

type TipVariant = 'tip' | 'warning' | 'danger' | 'info'

interface TipBoxProps {
  variant?: TipVariant
  children: ReactNode
}

const styles: Record<TipVariant, { bg: string; border: string; icon: string; label: string }> = {
  tip: { bg: 'bg-terraria-green/10', border: 'border-terraria-green', icon: '💡', label: 'Tip' },
  warning: { bg: 'bg-yellow-900/20', border: 'border-yellow-500', icon: '⚠️', label: 'Warning' },
  danger: { bg: 'bg-terraria-red/10', border: 'border-terraria-red', icon: '☠️', label: 'Danger' },
  info: { bg: 'bg-terraria-blue/10', border: 'border-terraria-blue', icon: 'ℹ️', label: 'Note' },
}

export default function TipBox({ variant = 'tip', children }: TipBoxProps) {
  const s = styles[variant]
  return (
    <div className={`${s.bg} border-l-4 ${s.border} rounded-r p-3 my-3`}>
      <div className="flex items-start gap-2">
        <span>{s.icon}</span>
        <div className="text-sm text-terraria-text leading-relaxed">
          <span className="font-semibold text-terraria-muted uppercase text-xs tracking-wide">{s.label}: </span>
          {children}
        </div>
      </div>
    </div>
  )
}
