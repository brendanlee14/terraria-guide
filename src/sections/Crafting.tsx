import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'
import ItemBadge from '../components/ui/ItemBadge'

const stationChain = [
  {
    station: 'By Hand',
    icon: '✋',
    unlocks: ['Wood platforms', 'Basic tools', 'Basic furniture'],
    note: 'No station needed — craft anywhere',
  },
  {
    station: 'Workbench',
    icon: '🪵',
    recipe: '10 Wood',
    unlocks: ['Wooden Sword', 'Torch', 'Chest', 'Wooden Bow', 'Wooden Door', 'Most furniture'],
    note: 'Your first crafting station — place it immediately',
  },
  {
    station: 'Furnace',
    icon: '🔥',
    recipe: '20 Stone + 4 Wood + 3 Torches (at Workbench)',
    unlocks: ['All metal bars from ore', 'Glass', 'Hellstone Bars (later)'],
    note: 'Required to smelt all ores into bars',
  },
  {
    station: 'Anvil',
    icon: '⚒️',
    recipe: '5 Iron or Lead Bars (at Workbench)',
    unlocks: ['All metal armour and tools', 'Chains', 'Hooks', 'Most pre-hardmode weapons'],
    note: 'Needed for almost all weapon and armour crafting',
  },
  {
    station: 'Tinkerer\'s Workshop',
    icon: '🔧',
    recipe: 'Buy from Goblin Tinkerer NPC (found underground)',
    unlocks: ['Accessory combinations', 'Rocket Boots + Hermes Boots = Spectre Boots'],
    note: 'Essential for combining accessories into powerful combos',
  },
]

const priorityRecipes = [
  { item: 'Torch', mats: '1 Gel + 1 Wood = 3 Torches', station: 'None', why: 'Light prevents enemy spawns indoors and helps you see underground' },
  { item: 'Wooden Platform', mats: '2 Wood = 2 Platforms', station: 'Workbench', why: 'Stack them to build floors and bridges — enemies can\'t jump through them' },
  { item: 'Grappling Hook', mats: '3 Chains + 1 Hook (drops from skeletons/piranhas)', station: 'Anvil', why: 'Game-changing mobility — lets you climb walls and escape pits' },
  { item: 'Mining Helmet', mats: '60 Cobweb + 10 Silk (on Loom)', station: 'Loom → Helmet slot', why: 'Alternative to torches — glows around your head while mining' },
  { item: 'Hermes Boots', mats: 'Found in chests — cannot be crafted', station: '—', why: 'Speed boost after running briefly — huge quality of life upgrade' },
  { item: 'Lesser Healing Potion', mats: '2 Mushroom + 1 Gel', station: 'None or Bottle', why: 'Heals 50 HP — stock up before exploring or fighting bosses' },
]

export default function Crafting() {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="🔨"
        title="Essential Crafting"
        subtitle="The crafting station chain and the recipes that matter most early on."
      />

      <TipBox variant="info">
        Terraria's crafting is <strong>proximity-based</strong> — you must be standing next to the correct crafting station for those recipes to appear in your crafting menu (bottom-left of inventory screen).
      </TipBox>

      <Card title="The Crafting Station Chain" accent="gold">
        <p className="mb-3 text-terraria-muted text-sm">Build these in order — each one unlocks the next tier of gear.</p>
        <div className="space-y-3">
          {stationChain.map((s) => (
            <div key={s.station} className="bg-terraria-panel rounded p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{s.icon}</span>
                <strong className="text-terraria-text">{s.station}</strong>
                {s.recipe && <span className="text-terraria-muted text-xs ml-auto">({s.recipe})</span>}
              </div>
              <p className="text-xs text-terraria-accent mb-1">{s.note}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {s.unlocks.map((u) => (
                  <span key={u} className="text-xs bg-terraria-border rounded px-1.5 py-0.5 text-terraria-muted">{u}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="How Smelting Works" accent="blue">
        <p>Ore you mine is raw — you need to <strong>smelt it into bars</strong> at a Furnace before you can craft with it.</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          {[
            ['Copper Ore × 3', 'Copper Bar'],
            ['Iron Ore × 3', 'Iron Bar'],
            ['Silver Ore × 5', 'Silver Bar'],
            ['Gold Ore × 5', 'Gold Bar'],
          ].map(([ore, bar]) => (
            <div key={ore} className="bg-terraria-panel rounded px-2 py-1.5 flex items-center justify-between gap-2">
              <span className="text-terraria-muted text-xs">{ore}</span>
              <span className="text-terraria-accent text-xs">→ {bar}</span>
            </div>
          ))}
        </div>
        <TipBox variant="tip">
          Each world generates <strong>one of two variants</strong> per tier (e.g. Copper OR Tin, Iron OR Lead). Check which you have by mining near the surface.
        </TipBox>
      </Card>

      <Card title="Priority Recipes for Beginners" accent="green">
        <div className="space-y-3 mt-1">
          {priorityRecipes.map((r) => (
            <div key={r.item} className="border-b border-terraria-border/40 pb-2 last:border-0 last:pb-0">
              <div className="flex items-start justify-between gap-2">
                <ItemBadge name={r.item} type="material" />
                <span className="text-terraria-muted text-xs shrink-0">{r.station}</span>
              </div>
              <p className="text-xs text-terraria-muted mt-1">📦 {r.mats}</p>
              <p className="text-xs text-terraria-text mt-0.5">💡 {r.why}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="The Guide NPC — Your Free Recipe Book" accent="purple">
        <p>Talk to the <strong>Guide NPC</strong> (spawns at your world's starting area in a house). He has a special feature:</p>
        <ol className="mt-2 list-decimal list-inside space-y-1 text-sm text-terraria-muted">
          <li>Open your inventory and pick up any item</li>
          <li>Click "Help" on the Guide</li>
          <li>Drag the item into the slot in his chat window</li>
          <li>He'll show you <strong>every recipe</strong> that uses that item</li>
        </ol>
        <TipBox variant="tip">
          Drag ores, crafting materials, even boss drops into the Guide's slot — he'll reveal what you can make with them. Invaluable for discovering recipes.
        </TipBox>
      </Card>
    </div>
  )
}
