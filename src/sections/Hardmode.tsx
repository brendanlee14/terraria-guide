import { useState } from 'react'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'

export default function Hardmode() {
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="💀"
        title="Hardmode & Beyond"
        subtitle="What happens after you defeat the Wall of Flesh — a roadmap for what's next."
      />

      {!revealed ? (
        <div className="bg-terraria-surface border-2 border-terraria-purple rounded-xl p-8 text-center space-y-4">
          <p className="text-4xl">🔒</p>
          <h2 className="font-pixel text-terraria-purple text-xs leading-loose">Spoiler Warning</h2>
          <p className="text-terraria-muted text-sm max-w-xs mx-auto">
            This section contains significant story/progression spoilers. Reveal only when you're ready to enter Hardmode or want a roadmap.
          </p>
          <button
            onClick={() => setRevealed(true)}
            className="bg-terraria-purple hover:bg-purple-700 text-white font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors"
          >
            Reveal Hardmode Content
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <TipBox variant="danger">
            You are past the point of no return. Hardmode has begun. The world is now significantly more dangerous — even surface enemies are tougher. Don't panic: progress is still linear.
          </TipBox>

          <Card title="What Changes in Hardmode" accent="red">
            <ul className="space-y-2 text-sm text-terraria-muted">
              <li>🌸 <strong className="text-terraria-text">The Hallow</strong> biome appears — a pink, fairy-tale zone. Enemies are tough but it's not evil. Unicorns, Pixies, and Gastropods spawn here.</li>
              <li>🟣 <strong className="text-terraria-text">Corruption / Crimson spreads fast</strong> — they now spread through Stone, Grass, and Sand in a V-shape from the centre of the map. Contain them with Clentaminator (endgame) or 3-block-wide trenches.</li>
              <li>⛏️ <strong className="text-terraria-text">New ores appear</strong> — Cobalt/Palladium, Mythril/Orichalcum, and Adamantite/Titanium are in your world now. You need a Pwnhammer to activate them (smash Demon Altars).</li>
              <li>👻 <strong className="text-terraria-text">Surface enemies are dangerous</strong> — Werewolves at night, Unicorns in the Hallow, Pixies everywhere. Get armour fast.</li>
            </ul>
          </Card>

          <Card title="Hardmode Ore Unlock" accent="gold">
            <p className="text-terraria-muted text-sm mb-2">Use the <strong className="text-terraria-text">Pwnhammer</strong> (dropped by Wall of Flesh) to smash Demon Altars in the Corruption/Crimson biome.</p>
            <ul className="space-y-1 text-sm text-terraria-muted">
              <li>1st smash → Cobalt or Palladium ore appears in your world</li>
              <li>2nd smash → Mythril or Orichalcum ore appears</li>
              <li>3rd smash → Adamantite or Titanium ore appears</li>
              <li>Each additional smash → repeats the cycle + spawns a Hardmode Hardness in the world</li>
            </ul>
            <TipBox variant="tip">
              Smash 3 altars minimum, then stop — each extra smash also causes 1 Corruption/Crimson block to appear randomly in your world.
            </TipBox>
          </Card>

          <Card title="Mechanical Bosses (Do These First)" accent="purple">
            <p className="text-terraria-muted text-sm mb-3">Three bosses that must be defeated to progress. They can be fought in any order. One of them randomly spawns on any night once you're in Hardmode.</p>
            <div className="space-y-3">
              {[
                { name: 'The Destroyer', icon: '🔩', note: 'Mechanical Eater of Worlds. Long, segmented. Use piercing weapons or Daedalus Stormbow + Holy Arrows.' },
                { name: 'The Twins', icon: '👁️👁️', note: 'Two mechanical eyes: Retinazer (lasers) and Spazmatism (fire). Kill Spazmatism first.' },
                { name: 'Skeletron Prime', icon: '🦴', note: 'Mechanical Skeletron. Four arms, armoured head. Destroy arms first to stop their attacks.' },
              ].map((b) => (
                <div key={b.name} className="bg-terraria-panel rounded p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span>{b.icon}</span>
                    <strong className="text-terraria-text text-sm">{b.name}</strong>
                  </div>
                  <p className="text-terraria-muted text-sm">{b.note}</p>
                </div>
              ))}
            </div>
            <p className="text-terraria-muted text-sm mt-2">Defeating all three mechanical bosses causes <strong className="text-terraria-text">Plantera's Bulbs</strong> to begin growing in the Underground Jungle.</p>
          </Card>

          <Card title="Plantera & The Temple" accent="green">
            <p className="text-terraria-muted text-sm mb-2">Break a glowing pink bulb in the Underground Jungle to summon <strong className="text-terraria-text">Plantera</strong>. Fight her in a large open cave or a big circular arena dug in the jungle.</p>
            <ul className="space-y-1 text-sm text-terraria-muted">
              <li>Drops the <strong className="text-terraria-text">Temple Key</strong> — unlocks the Jungle Temple</li>
              <li>The Temple contains <strong className="text-terraria-text">Golem</strong> (next boss)</li>
              <li>Defeat Plantera → Dungeon gets more loot and tougher enemies</li>
            </ul>
          </Card>

          <Card title="Full Progression Roadmap" accent="blue">
            <div className="space-y-1 text-sm">
              {[
                ['1', 'Enter Hardmode (Wall of Flesh defeated)'],
                ['2', 'Mine Cobalt/Palladium → craft armour + Mythril Anvil'],
                ['3', 'Mine Mythril/Orichalcum → craft armour'],
                ['4', 'Mine Adamantite/Titanium → craft armour'],
                ['5', 'Defeat The Destroyer, The Twins, Skeletron Prime'],
                ['6', 'Craft Hallowed Armour from Mechanical Boss drops'],
                ['7', 'Defeat Plantera → get Temple Key'],
                ['8', 'Defeat Golem in the Jungle Temple'],
                ['9', 'Defeat Empress of Light (optional, very hard)'],
                ['10', 'Defeat Duke Fishron (optional, great loot)'],
                ['11', 'Enter the Dungeon post-Plantera → fight Lunatic Cultist'],
                ['12', 'Defeat the 4 Celestial Pillars'],
                ['13', 'Defeat the Moon Lord — you win!'],
              ].map(([n, step]) => (
                <div key={n} className="flex items-start gap-3 py-1 border-b border-terraria-border/30 last:border-0">
                  <span className="text-terraria-accent font-pixel text-xs w-4 shrink-0">{n}</span>
                  <span className="text-terraria-muted">{step}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
