import { useState, useEffect } from 'react'

interface CheckItem {
  id: string
  label: string
}

interface ProgressChecklistProps {
  storageKey: string
  items: CheckItem[]
  title?: string
}

export default function ProgressChecklist({ storageKey, items, title = 'Checklist' }: ProgressChecklistProps) {
  const [checked, setChecked] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      return stored ? new Set(JSON.parse(stored)) : new Set()
    } catch {
      return new Set()
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify([...checked]))
  }, [checked, storageKey])

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const reset = () => setChecked(new Set())

  const done = checked.size
  const total = items.length
  const pct = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="bg-terraria-surface border border-terraria-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-pixel text-terraria-accent text-xs">{title}</h3>
        <div className="flex items-center gap-3">
          <span className="text-terraria-muted text-xs">{done}/{total}</span>
          {done > 0 && (
            <button onClick={reset} className="text-terraria-muted hover:text-terraria-red text-xs transition-colors">
              Reset
            </button>
          )}
        </div>
      </div>
      <div className="w-full bg-terraria-border rounded-full h-1.5 mb-4">
        <div
          className="bg-terraria-green h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={checked.has(item.id)}
                onChange={() => toggle(item.id)}
                className="mt-0.5 accent-terraria-green flex-shrink-0"
              />
              <span
                className={`text-sm leading-snug transition-colors ${
                  checked.has(item.id) ? 'text-terraria-muted line-through' : 'text-terraria-text group-hover:text-terraria-accent'
                }`}
              >
                {item.label}
              </span>
            </label>
          </li>
        ))}
      </ul>
      {done === total && total > 0 && (
        <p className="mt-3 text-terraria-green text-sm font-medium text-center">
          ✅ All done! Ready for night.
        </p>
      )}
    </div>
  )
}
