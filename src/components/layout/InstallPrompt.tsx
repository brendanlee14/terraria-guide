import { usePWAInstall } from '../../hooks/usePWAInstall'

export default function InstallPrompt() {
  const { isInstallable, triggerInstall, dismiss } = usePWAInstall()

  if (!isInstallable) return null

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm mx-4">
      <div className="bg-terraria-surface border border-terraria-accent rounded-lg shadow-xl p-4 flex items-center gap-3">
        <span className="text-2xl">📱</span>
        <div className="flex-1 min-w-0">
          <p className="text-terraria-text text-sm font-medium">Install Terraria Guide</p>
          <p className="text-terraria-muted text-xs">Access offline, anytime</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={dismiss}
            className="text-terraria-muted hover:text-terraria-text text-xs px-2 py-1 transition-colors"
          >
            Later
          </button>
          <button
            onClick={triggerInstall}
            className="bg-terraria-accent text-terraria-bg text-xs font-semibold px-3 py-1.5 rounded hover:bg-terraria-accent-dim transition-colors"
          >
            Install
          </button>
        </div>
      </div>
    </div>
  )
}
