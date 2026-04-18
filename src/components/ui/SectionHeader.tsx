interface SectionHeaderProps {
  title: string
  subtitle?: string
  icon?: string
}

export default function SectionHeader({ title, subtitle, icon }: SectionHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        {icon && <span className="text-3xl">{icon}</span>}
        <h1 className="font-pixel text-terraria-accent text-sm leading-relaxed">{title}</h1>
      </div>
      {subtitle && <p className="text-terraria-muted text-sm ml-0">{subtitle}</p>}
      <div className="mt-3 h-px bg-terraria-border" />
    </div>
  )
}
