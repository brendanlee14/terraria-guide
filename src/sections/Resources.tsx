import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'
import ItemBadge from '../components/ui/ItemBadge'

const oreTiers = [
  {
    tier: 1,
    ores: ['Copper', 'Tin'],
    color: 'border-orange-600',
    depth: 'Near surface (0–300 ft)',
    bars: 3,
    use: 'First tools and basic armour',
  },
  {
    tier: 2,
    ores: ['Iron', 'Lead'],
    color: 'border-gray-400',
    depth: 'Surface to Underground (0–800 ft)',
    bars: 3,
    use: 'Better tools, Anvil, Iron armour',
  },
  {
    tier: 3,
    ores: ['Silver', 'Tungsten'],
    color: 'border-gray-300',
    depth: 'Underground (400–1400 ft)',
    bars: 5,
    use: 'Silver/Tungsten armour, better weapons',
  },
  {
    tier: 4,
    ores: ['Gold', 'Platinum'],
    color: 'border-terraria-accent',
    depth: 'Cavern (800–2500 ft)',
    bars: 5,
    use: 'Best pre-boss armour — aim for this set',
  },
  {
    tier: 5,
    ores: ['Demonite', 'Crimtane'],
    color: 'border-terraria-purple',
    depth: 'Drop from Corruption/Crimson bosses',
    bars: 4,
    use: 'Best pre-hardmode gear — need Shadow/Blood Altar to craft',
  },
  {
    tier: 6,
    ores: ['Hellstone'],
    color: 'border-terraria-red',
    depth: 'Underworld only',
    bars: 3,
    use: 'Molten armour & tools — best pre-hardmode tier',
  },
]

export default function Resources() {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="⛏️"
        title="Mining & Resources"
        subtitle="The ore treadmill — from copper to hellstone, where to find everything."
      />

      <TipBox variant="info">
        Each world randomly picks <strong>one ore variant per tier</strong> — you'll have either Copper or Tin, Iron or Lead, etc. You won't know which until you start mining.
      </TipBox>

      <Card title="Ore Tier Progression" accent="gold">
        <div className="space-y-2">
          {oreTiers.map((t) => (
            <div key={t.tier} className={`border-l-4 ${t.color} pl-3 py-2 bg-terraria-panel/50 rounded-r`}>
              <div className="flex items-center justify-between flex-wrap gap-1 mb-1">
                <div className="flex gap-1">
                  {t.ores.map((o) => <ItemBadge key={o} name={o} type="material" />)}
                </div>
                <span className="text-terraria-muted text-xs">{t.depth}</span>
              </div>
              <p className="text-xs text-terraria-text">{t.use}</p>
              {t.tier <= 4 && <p className="text-xs text-terraria-muted mt-0.5">Smelting: {t.bars} ore → 1 bar</p>}
            </div>
          ))}
        </div>
      </Card>

      <TipBox variant="tip">
        Use a <strong>Spelunker Potion</strong> while mining — it makes ores, gems, chests, and life crystals glow bright yellow through walls. Craft from Gold Ore + Blinkroot + Moonglow + Bottled Water.
      </TipBox>

      <Card title="Mining Tips" accent="blue">
        <ul className="space-y-2 text-sm text-terraria-muted">
          <li>🔦 <strong className="text-terraria-text">Bring lots of torches</strong> — place them as you go so you can navigate back out</li>
          <li>🪝 <strong className="text-terraria-text">Grappling Hook</strong> is essential underground — it lets you climb walls and escape water/lava pits</li>
          <li>🪜 <strong className="text-terraria-text">Rope</strong> (found in pots/chests) lets you drop down safely and climb back up</li>
          <li>💊 <strong className="text-terraria-text">Carry healing potions</strong> — cave enemies hit harder than surface ones</li>
          <li>🚪 <strong className="text-terraria-text">Build outpost rooms</strong> underground with a bed — sets a temporary spawn point</li>
          <li>🧱 <strong className="text-terraria-text">Block off lava</strong> with dirt/stone blocks — lava lakes in the Cavern layer will destroy your items</li>
        </ul>
      </Card>

      <Card title="Other Important Resources" accent="green">
        <div className="space-y-3">
          <div>
            <h4 className="text-terraria-text font-semibold text-sm mb-1">❤️ Life Crystals</h4>
            <p className="text-terraria-muted text-sm">Glowing pink/red crystals embedded in cavern walls. Use them to add +20 HP (max 400 HP from crystals). Find 15 to max out pre-hardmode health. Use Spelunker Potion — they glow bright yellow.</p>
          </div>
          <div className="border-t border-terraria-border pt-3">
            <h4 className="text-terraria-text font-semibold text-sm mb-1">💎 Gems</h4>
            <p className="text-terraria-muted text-sm">Amethyst, Topaz, Sapphire, Emerald, Ruby, Diamond, and Amber spawn underground. Used for magic staves, gem robe sets, and hooks. Diamond and Ruby are rarest and most valuable.</p>
          </div>
          <div className="border-t border-terraria-border pt-3">
            <h4 className="text-terraria-text font-semibold text-sm mb-1">🕸️ Cobwebs</h4>
            <p className="text-terraria-muted text-sm">Found all over caves. 7 Cobwebs → 1 Silk at a Loom. Silk is used for beds, mining helmets, and vanity items. Collect hundreds early.</p>
          </div>
          <div className="border-t border-terraria-border pt-3">
            <h4 className="text-terraria-text font-semibold text-sm mb-1">💀 Shadow Orbs / Crimson Hearts</h4>
            <p className="text-terraria-muted text-sm">Found in the Corruption/Crimson biome deep underground. Smash them with a Nightmare/Deathbringer Pickaxe (or Bombs). Every 3rd one you smash summons a meteor and spawns the Goblin Army. Drop the Musket or The Undertaker.</p>
            <TipBox variant="warning">
              Smashing 3 Shadow Orbs or Crimson Hearts <strong>summons the Eater of Worlds / Brain of Cthulhu</strong> — have armour and potions ready before you do this.
            </TipBox>
          </div>
        </div>
      </Card>

      <Card title="Hardmode Ores (Preview)" accent="purple">
        <p className="text-terraria-muted text-sm mb-2">When you defeat the Wall of Flesh, these ores generate in your world. Three tiers, same pattern as before (one of two variants per tier):</p>
        <div className="grid grid-cols-3 gap-2 text-xs text-center">
          {[['Cobalt / Palladium', 'Tier 1'], ['Mythril / Orichalcum', 'Tier 2'], ['Adamantite / Titanium', 'Tier 3']].map(([ore, tier]) => (
            <div key={ore} className="bg-terraria-panel rounded p-2">
              <p className="text-terraria-text font-medium">{ore}</p>
              <p className="text-terraria-muted mt-0.5">{tier}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
