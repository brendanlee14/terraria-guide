import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'
import ItemBadge from '../components/ui/ItemBadge'

const classes = [
  {
    name: 'Melee',
    icon: '⚔️',
    color: 'border-terraria-red',
    desc: 'Swords, spears, flails, yoyos. High defence, up-close fighting. Easiest for beginners — just swing at things.',
    early: ['Copper Shortsword', 'Wooden Sword', 'Spear'],
    pros: 'Tanky, simple, great defence from armour',
    cons: 'Must get close to enemies',
  },
  {
    name: 'Ranged',
    icon: '🏹',
    color: 'border-terraria-green',
    desc: 'Bows, guns, repeaters. Attack from a safe distance. Requires ammo (arrows, bullets) but very safe to play.',
    early: ['Wooden Bow', 'Sling', 'Flintlock Pistol'],
    pros: 'Safe distance, great for bosses',
    cons: 'Needs ammo supply, costs money',
  },
  {
    name: 'Magic',
    icon: '🔮',
    color: 'border-terraria-blue',
    desc: 'Wands, spellbooks, staves. Powerful area effects, uses Mana instead of ammo. Fragile but high damage.',
    early: ['Wand of Sparkling', 'Vilethorn', 'Water Bolt'],
    pros: 'Huge damage, no ammo cost',
    cons: 'Low defence, mana management',
  },
  {
    name: 'Summoner',
    icon: '🕷️',
    color: 'border-terraria-purple',
    desc: 'Whips and summon staffs. Spawn minions to fight for you. Hard mode is where summoner really shines.',
    early: ['Slime Staff', 'Flinx Staff'],
    pros: 'Hands-free damage, good for mining',
    cons: 'Very weak early game, low defence',
  },
]

export default function Progression() {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="⚔️"
        title="Character & Classes"
        subtitle="Understanding how your character grows and which playstyle suits you."
      />

      <TipBox variant="info">
        Terraria doesn't lock you into a class — you can use any weapon at any time. But focusing on one class means your armour set bonuses and accessories stack for much higher damage and survivability.
      </TipBox>

      <Card title="The Four Classes" accent="gold">
        <div className="space-y-4">
          {classes.map((c) => (
            <div key={c.name} className={`border-l-4 ${c.color} pl-3`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{c.icon}</span>
                <strong className="text-terraria-text">{c.name}</strong>
              </div>
              <p className="text-sm text-terraria-muted mb-1">{c.desc}</p>
              <div className="flex flex-wrap gap-1 mb-1">
                {c.early.map((item) => <ItemBadge key={item} name={item} type="weapon" />)}
              </div>
              <p className="text-xs text-terraria-green">✅ {c.pros}</p>
              <p className="text-xs text-terraria-red">❌ {c.cons}</p>
            </div>
          ))}
        </div>
      </Card>

      <TipBox variant="tip">
        <strong>Beginner recommendation:</strong> Start with Melee or Ranged. Melee is the most forgiving — high defence means you survive mistakes. Ranged is safer for boss fights.
      </TipBox>

      <Card title="Increasing Your Max Health" accent="red">
        <p>You start with <strong>100 HP</strong>. The maximum is <strong>500 HP</strong> (or 600 with a special accessory).</p>
        <ul className="mt-2 space-y-1.5 list-disc list-inside text-terraria-muted text-sm">
          <li>Find <ItemBadge name="Life Crystal" type="consumable" /> underground — each one adds 20 HP</li>
          <li>You need 15 Life Crystals to reach 400 HP (the pre-hardmode cap)</li>
          <li>They look like a red heart encased in a crystal, glowing in cavern walls</li>
          <li>In hardmode, <ItemBadge name="Life Fruit" /> from the Underground Jungle adds another 5 HP each (up to 500)</li>
        </ul>
      </Card>

      <Card title="Pre-Hardmode vs Hardmode" accent="purple">
        <p>Terraria has two distinct halves:</p>
        <div className="mt-3 grid grid-cols-1 gap-3">
          <div className="bg-terraria-green/10 border border-terraria-green/30 rounded p-3">
            <p className="font-semibold text-terraria-green text-sm mb-1">Pre-Hardmode</p>
            <p className="text-sm text-terraria-muted">Where you start. Manageable enemies, 5 bosses to defeat, ends when you kill the Wall of Flesh.</p>
          </div>
          <div className="bg-terraria-red/10 border border-terraria-red/30 rounded p-3">
            <p className="font-semibold text-terraria-red text-sm mb-1">Hardmode</p>
            <p className="text-sm text-terraria-muted">Triggered by defeating the Wall of Flesh. New biomes, stronger enemies, new ore tiers, and 3 mechanical bosses await. The real game begins here.</p>
          </div>
        </div>
        <TipBox variant="warning">
          Don't trigger Hardmode until you feel ready. Hardmode enemies near your base can tear through wooden buildings. Make sure you have at least Gold/Platinum armour first.
        </TipBox>
      </Card>

      <Card title="Armour Sets (Pre-Hardmode Progression)" accent="blue">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left mt-1">
            <thead>
              <tr className="border-b border-terraria-border">
                <th className="pb-2 text-terraria-accent font-semibold pr-4">Armour</th>
                <th className="pb-2 text-terraria-accent font-semibold pr-4">Defence</th>
                <th className="pb-2 text-terraria-accent font-semibold">How to get</th>
              </tr>
            </thead>
            <tbody className="text-terraria-muted">
              {[
                ['Wood / Cactus', '3–6', 'Craft from Wood or Cactus — your starting armour'],
                ['Copper / Tin', '6–10', 'Smelt ore found near the surface'],
                ['Iron / Lead', '10–14', 'Smelt ore from surface/shallow underground'],
                ['Gold / Platinum', '16–19', 'Smelt ore from deeper underground — aim for this!'],
                ['Shadow / Crimson', '19–25', 'Craft from boss drops — best pre-hardmode armour'],
              ].map(([a, d, h]) => (
                <tr key={a} className="border-b border-terraria-border/40">
                  <td className="py-1.5 pr-4 text-terraria-text font-medium">{a}</td>
                  <td className="py-1.5 pr-4">{d}</td>
                  <td className="py-1.5">{h}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
