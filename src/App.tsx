import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import InstallPrompt from './components/layout/InstallPrompt'
import FirstDay from './sections/FirstDay'
import Progression from './sections/Progression'
import Crafting from './sections/Crafting'
import Biomes from './sections/Biomes'
import Resources from './sections/Resources'
import Bosses from './sections/Bosses'
import Building from './sections/Building'
import Hardmode from './sections/Hardmode'
import ChatSection from './sections/ChatSection'

export default function App() {
  return (
    <>
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/first-day" replace />} />
          <Route path="/first-day" element={<FirstDay />} />
          <Route path="/progression" element={<Progression />} />
          <Route path="/crafting" element={<Crafting />} />
          <Route path="/biomes" element={<Biomes />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/bosses" element={<Bosses />} />
          <Route path="/building" element={<Building />} />
          <Route path="/hardmode" element={<Hardmode />} />
          <Route path="/chat" element={<ChatSection />} />
          <Route path="*" element={<Navigate to="/first-day" replace />} />
        </Routes>
      </AppShell>
      <InstallPrompt />
    </>
  )
}
