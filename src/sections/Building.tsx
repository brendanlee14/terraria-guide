import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'
import ItemBadge from '../components/ui/ItemBadge'

const npcs = [
  { name: 'Guide', icon: '📖', priority: 'Spawn', note: 'Spawns automatically at the start. Shows recipes for any item — essential.' },
  { name: 'Merchant', icon: '💰', priority: 'Early', note: 'Moves in when you have 50 Silver Coins. Sells basic supplies, Mining Helmet, Piggy Bank.' },
  { name: 'Nurse', icon: '💊', priority: 'Early', note: 'Moves in when you have over 100 max HP. Heals you instantly for coins — place her near boss arenas!' },
  { name: 'Demolitionist', icon: '💣', priority: 'Early', note: 'Moves in when you have explosives. Sells Grenades and Bombs — useful for mining.' },
  { name: 'Arms Dealer', icon: '🔫', priority: 'Mid', note: 'Moves in when you have a gun or bullet. Sells Musket Balls and later Unholy Arrows.' },
  { name: 'Dryad', icon: '🌿', priority: 'Mid', note: 'Moves in after defeating any boss. Sells seeds, Purification Powder, and biome-specific items.' },
  { name: 'Goblin Tinkerer', icon: '🔧', priority: 'Mid', note: 'Found underground after a Goblin Army event. Sells the Tinkerer\'s Workshop for combining accessories.' },
  { name: 'Witch Doctor', icon: '🪄', priority: 'Late', note: 'Moves in after defeating Queen Bee. Sells Imbuing Station and Summoner accessories.' },
]

const housingRequirements = [
  { req: 'Minimum size', detail: 'At least 10 blocks wide × 4 blocks tall (interior space)' },
  { req: 'Walls', detail: 'Must have background walls (right-click to place Wall blocks)' },
  { req: 'Lighting', detail: 'At least one light source (torch, candle, lantern)' },
  { req: 'Entrance', detail: 'A door OR platform that enemies can\'t access from below' },
  { req: 'Flat surface item', detail: 'A table, workbench, or dresser' },
  { req: 'Comfort item', detail: 'A chair, bench, or throne' },
  { req: 'Ceiling & floor', detail: 'Full blocks all the way across (no gaps)' },
]

export default function Building() {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="🏠"
        title="Building & Housing"
        subtitle="Get NPCs to move in and keep them alive — they make the game dramatically easier."
      />

      <TipBox variant="info">
        NPCs are critical. The Nurse alone can save your life during boss fights (click her mid-fight to heal for coins). Getting NPCs requires building valid houses for them to live in.
      </TipBox>

      <Card title="Housing Requirements" accent="gold">
        <p className="text-terraria-muted text-sm mb-3">Every NPC needs a valid house. A house must have ALL of the following:</p>
        <ul className="space-y-2">
          {housingRequirements.map((r) => (
            <li key={r.req} className="flex gap-3 text-sm">
              <span className="text-terraria-accent shrink-0">✓</span>
              <div>
                <strong className="text-terraria-text">{r.req}:</strong>{' '}
                <span className="text-terraria-muted">{r.detail}</span>
              </div>
            </li>
          ))}
        </ul>
        <TipBox variant="tip">
          Open your inventory → Housing (house icon) → click a room with the query tool to check if it's a valid house. It will tell you exactly what's missing.
        </TipBox>
      </Card>

      <Card title="Important NPCs (Priority Order)" accent="blue">
        <div className="space-y-3">
          {npcs.map((n) => (
            <div key={n.name} className="flex items-start gap-3 border-b border-terraria-border/40 pb-2 last:border-0 last:pb-0">
              <span className="text-xl mt-0.5 shrink-0">{n.icon}</span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <strong className="text-terraria-text text-sm">{n.name}</strong>
                  <span className="text-xs bg-terraria-border text-terraria-muted px-1.5 py-0.5 rounded">{n.priority}</span>
                </div>
                <p className="text-terraria-muted text-sm mt-0.5">{n.note}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <TipBox variant="warning">
        NPCs <strong>die</strong> if enemies reach them. They respawn the next day if their house is intact, but you lose their shop access until then. Protect your base!
      </TipBox>

      <Card title="NPC Happiness System" accent="green">
        <p className="text-terraria-muted text-sm mb-2">Each NPC has preferred biomes and neighbours. Happy NPCs offer a <strong>price discount</strong> and some sell exclusive items.</p>
        <ul className="space-y-1.5 text-sm text-terraria-muted">
          <li>🌲 <strong className="text-terraria-text">Guide</strong> likes the Forest biome + Clothier neighbour</li>
          <li>💰 <strong className="text-terraria-text">Merchant</strong> likes the Forest biome + Golfer neighbour</li>
          <li>💊 <strong className="text-terraria-text">Nurse</strong> likes the Hallow biome + Arms Dealer neighbour</li>
          <li>🌿 <strong className="text-terraria-text">Dryad</strong> likes the Jungle biome + Witch Doctor neighbour</li>
        </ul>
        <p className="text-terraria-muted text-sm mt-2">For now, don't stress about this — just get NPCs moved in. Happiness is a late-game optimisation.</p>
      </Card>

      <Card title="Building Tips" accent="purple">
        <ul className="space-y-2 text-sm text-terraria-muted">
          <li>🪵 <strong className="text-terraria-text">Wood is fine</strong> for early buildings — upgrade to stone/brick later for aesthetics</li>
          <li>🪟 <strong className="text-terraria-text">Glass walls</strong> let you see outside while keeping enemies out</li>
          <li>📐 <strong className="text-terraria-text">Platforms</strong> as floors let you drop through them — great for vertical bases</li>
          <li>💡 <strong className="text-terraria-text">Peace Candle</strong> (crafted or found) reduces enemy spawn rate nearby — great for your base</li>
          <li>🛏️ <strong className="text-terraria-text">Beds</strong> let you skip nights and set spawn points — craft with 5 Silk + 15 Wood</li>
          <li>🗺️ <strong className="text-terraria-text">Map markers</strong> — press M to open the map and right-click to place a waypoint icon</li>
        </ul>

        <div className="mt-3">
          <p className="text-terraria-text text-sm font-semibold mb-2">Quick base setup order:</p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-terraria-muted">
            <li>Build main house (you live here)</li>
            <li>Add 3–4 NPC rooms adjacent or above/below</li>
            <li>Place <ItemBadge name="Chest" type="tool" /> rooms for organised storage</li>
            <li>Add a crafting room with all stations nearby</li>
            <li>Build a boss arena nearby (flat, open, platforms)</li>
          </ol>
        </div>
      </Card>
    </div>
  )
}
