import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import TipBox from '../components/ui/TipBox'
import ItemBadge from '../components/ui/ItemBadge'
import ProgressChecklist from '../components/ui/ProgressChecklist'

const checklistItems = [
  { id: 'chop-wood', label: 'Chop 100+ Wood from trees (hold left click on tree trunks)' },
  { id: 'craft-workbench', label: 'Craft a Workbench (10 Wood) — opens near the Guide NPC' },
  { id: 'craft-tools', label: 'Craft a Wooden Sword, Wooden Bow, or Copper/Iron tools' },
  { id: 'collect-torches', label: 'Craft Torches (Gel from slimes + Wood) — at least 20' },
  { id: 'dig-foundation', label: 'Dig a flat area or clear a spot for your base' },
  { id: 'build-walls', label: 'Build walls and a roof (3 blocks tall minimum)' },
  { id: 'add-door', label: 'Place a Wooden Door (requires Workbench — 6 Wood)' },
  { id: 'place-torches-inside', label: 'Place torches inside — light level prevents monsters spawning' },
  { id: 'place-chest', label: 'Craft and place a Chest (8 Wood + 2 Iron/Lead Bars) to store loot' },
  { id: 'find-guide', label: 'Find the Guide NPC — he lives near your spawn and gives free crafting tips' },
  { id: 'survive-night', label: 'Survive your first night! (stay inside or fight zombies outside)' },
]

export default function FirstDay() {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionHeader
        icon="🌅"
        title="First Day Survival"
        subtitle="Everything you need to do before the sun sets on day one."
      />

      <TipBox variant="info">
        Terraria uses a day/night cycle. You have roughly <strong>15 real-time minutes</strong> of daylight before dangerous enemies spawn at night. Use it wisely.
      </TipBox>

      <Card title="Step 1 — Chop Trees" accent="green">
        <p>Your first action in every new world: punch trees. Left-click and hold on a tree trunk to chop it. Collect at least <strong>100 Wood</strong> — you'll need it for everything.</p>
        <ul className="mt-2 space-y-1 list-disc list-inside text-terraria-muted">
          <li>Slimes will hop toward you — kill them for <strong>Gel</strong> (used to make Torches)</li>
          <li>Pick up any <ItemBadge name="Mushroom" type="consumable" /> you see — they restore 15 HP</li>
          <li>Smash pots you find — they contain random useful items</li>
        </ul>
      </Card>

      <Card title="Step 2 — Craft a Workbench" accent="gold">
        <p>Open your inventory (<strong>Esc</strong>), go to the crafting panel (bottom left), and craft a <ItemBadge name="Workbench" type="tool" /> with 10 Wood. Place it on the ground.</p>
        <p className="mt-2">The Workbench unlocks most early recipes. <strong>Stand next to it</strong> when crafting — Terraria crafting is proximity-based.</p>
        <TipBox variant="tip">
          The <strong>Guide NPC</strong> (the man in green clothes near your spawn) shows you what items can be crafted with any ingredient. Click him and drag an item onto the chat window.
        </TipBox>
      </Card>

      <Card title="Step 3 — Build Your Shelter" accent="blue">
        <p>Before nightfall, build a basic house. It doesn't need to be pretty — just functional:</p>
        <ol className="mt-2 space-y-1 list-decimal list-inside text-terraria-muted">
          <li>Dig a flat area or build on the surface</li>
          <li>Build walls (at least 3 blocks tall, 8+ wide)</li>
          <li>Place a roof of blocks</li>
          <li>Add a <ItemBadge name="Wooden Door" type="tool" /> — doors block zombies (they can break down doorless entrances)</li>
          <li>Place <ItemBadge name="Torch" type="consumable" /> inside — light stops enemies from spawning inside</li>
        </ol>
        <TipBox variant="warning">
          Zombies can open doors at night! If you find a <strong>Wooden Door</strong> gets beaten down, dig a 2-block drop at your entrance instead — enemies can't jump down into it.
        </TipBox>
      </Card>

      <Card title="Step 4 — What Happens at Night" accent="red">
        <p>At night, the music changes and the sky darkens. <strong>Zombies</strong> and <strong>Demon Eyes</strong> spawn on the surface. As a beginner:</p>
        <ul className="mt-2 space-y-1 list-disc list-inside text-terraria-muted">
          <li>Stay inside your shelter — let the night pass</li>
          <li>If you fight outside, Demon Eyes fly and track you — bring a bow</li>
          <li>Death drops some coins but you respawn at your spawn point</li>
        </ul>
        <p className="mt-2">You get <strong>Demon Wings</strong> and eye lenses from Demon Eyes — save these, they're crafting materials for later.</p>
      </Card>

      <Card title="Key Early Stats" accent="purple">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-terraria-accent text-xs font-semibold mb-1">❤️ Health</p>
            <p>You start with <strong>100 HP</strong>. Find Life Crystals underground to increase max HP (up to 400).</p>
          </div>
          <div>
            <p className="text-terraria-blue text-xs font-semibold mb-1">🔵 Mana</p>
            <p>Start with <strong>20 Mana</strong>. Only needed if you use magic weapons. Find Mana Crystals underground.</p>
          </div>
        </div>
      </Card>

      <div className="pt-2">
        <ProgressChecklist
          storageKey="terraria-first-day"
          items={checklistItems}
          title="First Day Checklist"
        />
      </div>
    </div>
  )
}
