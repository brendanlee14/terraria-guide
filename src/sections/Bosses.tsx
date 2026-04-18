import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'
import ItemBadge from '../components/ui/ItemBadge'

const bosses = [
  {
    name: 'King Slime',
    icon: '👑',
    difficulty: 'Easy',
    diffColor: 'text-terraria-green',
    optional: true,
    summon: 'Slime Crown (20 Gold/Plat Bars + 99 Gel at Workbench) or random spawn when many slimes are killed',
    arena: 'Open flat area — he\'s large and slow but teleports',
    gear: 'Any basic armour, any weapon',
    drops: ['Slime Hook', 'Ninja gear vanity', 'Gel (lots)'],
    why: 'Optional but easy — Slime Hook is a fun early grapple',
  },
  {
    name: 'Eye of Cthulhu',
    icon: '👁️',
    difficulty: 'Easy',
    diffColor: 'text-terraria-green',
    optional: false,
    summon: 'Suspicious Looking Eye (6 Lens at Demon Altar) or auto-spawns when you have 200+ HP and 10+ defence',
    arena: 'Large flat area, 200+ blocks wide. Place campfire and heart lantern for HP regen.',
    gear: 'Gold/Platinum armour or better, Grappling Hook, Iron Skin Potion',
    drops: ['Demonite/Crimtane Ore', 'Tissue Samples/Shadow Scales', 'Binoculars'],
    why: 'First real boss — drops ore for the next boss fight\'s best gear',
  },
  {
    name: 'Eater of Worlds / Brain of Cthulhu',
    icon: '🐛',
    difficulty: 'Moderate',
    diffColor: 'text-yellow-400',
    optional: false,
    summon: 'Worm Food / Bloody Spine at a Demon/Crimson Altar — OR smash 3 Shadow Orbs/Crimson Hearts',
    arena: 'Eater of Worlds: fight inside the Corruption. Brain: fight inside the Crimson. Flat space helps.',
    gear: 'Gold/Platinum armour, Crimtane/Demonite armour if you have it, Gravitation Potion helps',
    drops: ['Demonite/Crimtane Ore (large amounts)', 'Shadow Scales / Tissue Samples (for Nightmare/Deathbringer Pickaxe)'],
    why: 'REQUIRED — drops materials for the next tier pickaxe which can mine Hellstone',
  },
  {
    name: 'Skeletron',
    icon: '💀',
    difficulty: 'Moderate',
    diffColor: 'text-yellow-400',
    optional: false,
    summon: 'Talk to the Old Man NPC at the Dungeon entrance at night',
    arena: 'Open area near the Dungeon. His hands do huge damage — kill them first, then attack the head.',
    gear: 'Shadow/Crimson armour, Molten Armour if possible, best weapon you have',
    drops: ['Skeletron Hand', 'Book of Skulls (magic)'],
    why: 'REQUIRED — unlocks the Dungeon, which has some of the best pre-hardmode loot in the game',
  },
  {
    name: 'Queen Bee',
    icon: '🐝',
    difficulty: 'Moderate',
    diffColor: 'text-yellow-400',
    optional: true,
    summon: 'Abeemination (crafted) or break a Larva inside a Jungle Hive',
    arena: 'She has 3 phases — dashes, shoots bees, hovers and shoots stingers. A flat arena in or near the jungle works.',
    gear: 'Gold/Platinum or better, ranged weapons are great here',
    drops: ['Bee Gun', 'Bee Keeper', 'The Bee\'s Knees bow', 'Hive Pack accessory', 'Honey Comb'],
    why: 'Drops excellent weapons (Bee Gun is powerful for magic users). Nurse NPC can be placed nearby to heal for coins mid-fight.',
  },
  {
    name: 'Wall of Flesh',
    icon: '👅',
    difficulty: 'Hard',
    diffColor: 'text-terraria-red',
    optional: false,
    summon: 'Throw a Guide Voodoo Doll (dropped by Voodoo Demons in the Underworld) into lava in the Underworld',
    arena: 'The entire Underworld floor — build a long bridge of ash/hellstone platforms spanning most of the map',
    gear: 'Full Molten Armour, best weapons you have, buff potions (Iron Skin, Swiftness, Regeneration)',
    drops: ['Pwnhammer (destroys Demon Altars in hardmode)', 'Emblem accessories', 'Clockwork Assault Rifle'],
    why: '⚠️ TRIGGERS HARDMODE — point of no return. New biomes spawn, enemies get dramatically stronger everywhere.',
  },
]

export default function Bosses() {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="👁️"
        title="Boss Guide"
        subtitle="Pre-hardmode bosses in recommended order — how to summon, survive, and what you get."
      />

      <TipBox variant="tip">
        Before any boss fight: build a <strong>flat arena</strong> with platforms, place a <strong>Campfire</strong> (health regen) and <strong>Heart Lantern</strong> (more regen), and stock up on <strong>Lesser Healing Potions</strong>. These three things make every boss significantly easier.
      </TipBox>

      <div className="space-y-4">
        {bosses.map((b, i) => (
          <Card key={b.name} accent={b.name === 'Wall of Flesh' ? 'red' : 'gold'}>
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">{b.icon}</span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-pixel text-terraria-accent text-xs">{i + 1}. {b.name}</h3>
                  <span className={`text-xs font-semibold ${b.diffColor}`}>{b.difficulty}</span>
                  {b.optional && <span className="text-xs bg-terraria-border text-terraria-muted px-1.5 py-0.5 rounded">Optional</span>}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div>
                <span className="text-terraria-muted text-xs uppercase tracking-wide font-semibold">Summon</span>
                <p className="text-terraria-text mt-0.5">{b.summon}</p>
              </div>
              <div>
                <span className="text-terraria-muted text-xs uppercase tracking-wide font-semibold">Arena & Strategy</span>
                <p className="text-terraria-text mt-0.5">{b.arena}</p>
              </div>
              <div>
                <span className="text-terraria-muted text-xs uppercase tracking-wide font-semibold">Recommended Gear</span>
                <p className="text-terraria-text mt-0.5">{b.gear}</p>
              </div>
              <div>
                <span className="text-terraria-muted text-xs uppercase tracking-wide font-semibold">Key Drops</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {b.drops.map((d) => <ItemBadge key={d} name={d} type="weapon" />)}
                </div>
              </div>
              <div className="bg-terraria-panel rounded p-2 mt-1">
                <p className="text-xs text-terraria-blue">💡 {b.why}</p>
              </div>
            </div>

            {b.name === 'Wall of Flesh' && (
              <TipBox variant="danger">
                <strong>Point of No Return!</strong> Once you kill the Wall of Flesh, the world enters Hardmode permanently. New biomes (Hallow, spread Corruption/Crimson) appear and overwrite parts of your world. Make sure your base is fortified and you're fully prepared before triggering this.
              </TipBox>
            )}
          </Card>
        ))}
      </div>

      <Card title="Boss Fight Checklist" accent="blue">
        <ul className="space-y-1.5 text-sm text-terraria-muted">
          <li>☐ Flat arena built (200+ blocks, 3 rows of platforms at different heights)</li>
          <li>☐ Campfire placed in arena</li>
          <li>☐ Heart Lantern placed in arena</li>
          <li>☐ 30+ Healing Potions in hotbar</li>
          <li>☐ Iron Skin Potion active (+8 defence)</li>
          <li>☐ Swiftness Potion active (+25% speed)</li>
          <li>☐ Regeneration Potion active (+HP regen)</li>
          <li>☐ Best available armour equipped</li>
          <li>☐ Saved the game (exit & rejoin)</li>
        </ul>
      </Card>
    </div>
  )
}
