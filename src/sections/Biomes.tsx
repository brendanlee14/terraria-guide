import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'

const surfaceBiomes = [
  {
    name: 'Forest',
    icon: '🌲',
    danger: 'Safe',
    dangerColor: 'text-terraria-green',
    desc: 'Your spawn biome. Slimes, zombies at night. Plenty of trees and surface chests. Start here.',
  },
  {
    name: 'Desert',
    icon: '🏜️',
    danger: 'Easy',
    dangerColor: 'text-terraria-green',
    desc: 'Sandy terrain, Antlions that spit sand. Cactus armour crafted from Cacti here. Useful for Sandstone blocks.',
  },
  {
    name: 'Snow / Tundra',
    icon: '❄️',
    danger: 'Moderate',
    dangerColor: 'text-yellow-400',
    desc: 'Ice blocks, Penguins, and Wolves at night. Frozen chests underground can have great loot. Slippery!',
  },
  {
    name: 'Ocean',
    icon: '🌊',
    danger: 'Moderate',
    dangerColor: 'text-yellow-400',
    desc: 'Both edges of your map. Sharks in the water, Crabs on shore. The Angler NPC is found sleeping here. Loot from Ocean chests.',
  },
  {
    name: 'Corruption / Crimson',
    icon: '☠️',
    danger: 'Dangerous',
    dangerColor: 'text-terraria-red',
    desc: 'One of these spawns in every world — they\'re mutually exclusive. Eater of Souls / Face Monsters are fast and hit hard early on. Avoid until you have Gold armour.',
  },
  {
    name: 'Jungle',
    icon: '🌿',
    danger: 'Very Dangerous',
    dangerColor: 'text-terraria-red',
    desc: 'Hornets, Man Eaters (vines that grab you), and Jungle Slimes. Great loot but brutal until mid pre-hardmode. Go here after getting Silver/Gold gear.',
  },
  {
    name: 'Mushroom',
    icon: '🍄',
    danger: 'Easy',
    dangerColor: 'text-terraria-green',
    desc: 'Rare above-ground biome. Glowing mushrooms, Truffle NPC (in hardmode). Mushrooms are plentiful here for potions.',
  },
]

const undergroundLayers = [
  {
    name: 'Surface',
    depth: '0 to ~200 ft',
    color: 'bg-terraria-green/20 border-terraria-green/40',
    desc: 'Where you start. Dirt, stone, and surface chests.',
  },
  {
    name: 'Underground',
    depth: '~200 to ~1200 ft',
    color: 'bg-yellow-900/20 border-yellow-600/40',
    desc: 'More dangerous enemies. Iron/Lead ore, Silver/Tungsten ore. Underground Jungle here. Caves get bigger.',
  },
  {
    name: 'Cavern',
    depth: '~1200 to ~4000 ft',
    color: 'bg-terraria-blue/20 border-terraria-blue/40',
    desc: 'The main mining layer. Gold/Platinum ore, Demonite/Crimtane. Life Crystals. Large cave systems. Spelunker Potion helps greatly here.',
  },
  {
    name: 'The Underworld',
    depth: 'Bottom of the map',
    color: 'bg-terraria-red/20 border-terraria-red/40',
    desc: 'Lava everywhere. Fire Imps, Bone Serpents. Hellstone ore (best pre-hardmode material). The Wall of Flesh boss spawns here.',
  },
]

export default function Biomes() {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="🌍"
        title="Biomes"
        subtitle="Know where you are and what to expect before you explore."
      />

      <TipBox variant="info">
        Your world is procedurally generated — biomes are always in roughly the same positions (Forest in the middle, Oceans at the edges, Corruption/Crimson somewhere on the surface) but never identical.
      </TipBox>

      <Card title="Surface Biomes" accent="green">
        <div className="space-y-3">
          {surfaceBiomes.map((b) => (
            <div key={b.name} className="flex items-start gap-3 pb-2 border-b border-terraria-border/40 last:border-0 last:pb-0">
              <span className="text-2xl mt-0.5 shrink-0">{b.icon}</span>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <strong className="text-terraria-text text-sm">{b.name}</strong>
                  <span className={`text-xs font-semibold ${b.dangerColor}`}>{b.danger}</span>
                </div>
                <p className="text-terraria-muted text-sm">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <TipBox variant="danger">
        <strong>Corruption / Crimson spreads!</strong> It slowly converts nearby blocks into corrupt/crimson variants. In hardmode this accelerates dramatically. Contain it early by digging a 3-block-wide trench around it.
      </TipBox>

      <Card title="Underground Layers" accent="blue">
        <p className="text-terraria-muted text-sm mb-3">Press <kbd className="bg-terraria-border px-1.5 py-0.5 rounded text-xs">Esc</kbd> and check the depth display (e.g. "200 ft below surface") to know which layer you're in.</p>
        <div className="space-y-2">
          {undergroundLayers.map((l) => (
            <div key={l.name} className={`border rounded p-3 ${l.color}`}>
              <div className="flex items-center justify-between mb-1">
                <strong className="text-terraria-text text-sm">{l.name}</strong>
                <span className="text-terraria-muted text-xs">{l.depth}</span>
              </div>
              <p className="text-terraria-muted text-sm">{l.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Biome Depth Chart" accent="gold">
        <div className="mt-1 rounded overflow-hidden border border-terraria-border text-xs text-center">
          {[
            { label: '☀️ Sky', bg: 'bg-blue-900/40', text: 'text-blue-300' },
            { label: '🌲 Surface', bg: 'bg-terraria-green/20', text: 'text-terraria-green' },
            { label: '⛏️ Underground', bg: 'bg-yellow-900/30', text: 'text-yellow-400' },
            { label: '💎 Cavern', bg: 'bg-terraria-blue/20', text: 'text-terraria-blue' },
            { label: '🔥 Underworld', bg: 'bg-terraria-red/20', text: 'text-terraria-red' },
          ].map((row) => (
            <div key={row.label} className={`${row.bg} ${row.text} py-2 font-semibold border-b border-terraria-border last:border-0`}>
              {row.label}
            </div>
          ))}
        </div>
        <p className="text-terraria-muted text-xs mt-2">Underground biomes (Corruption, Jungle, Ice, Mushroom) exist within the Underground and Cavern layers.</p>
      </Card>

      <Card title="Special Structures to Find" accent="purple">
        <ul className="space-y-2 text-sm text-terraria-muted">
          <li><strong className="text-terraria-text">Floating Islands</strong> — Above the clouds. Rare chests with Starfury sword or Lucky Horseshoe (negates fall damage). Mine upward or use a Gravitation Potion.</li>
          <li><strong className="text-terraria-text">Dungeon</strong> — Large blue/green/pink brick structure on one side of the map. Locked until you defeat Skeletron. Contains powerful loot.</li>
          <li><strong className="text-terraria-text">Underground Jungle Temple</strong> — Accessible only after defeating Plantera (hardmode). Contains best traps and gear.</li>
          <li><strong className="text-terraria-text">Underground Houses</strong> — Randomly spawned in underground. Often contain chests with rare items and coins.</li>
        </ul>
      </Card>
    </div>
  )
}
