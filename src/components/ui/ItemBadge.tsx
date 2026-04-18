type ItemType = 'weapon' | 'armor' | 'material' | 'consumable' | 'accessory' | 'tool'

interface ItemBadgeProps {
  name: string
  type?: ItemType
}

const typeColor: Record<ItemType, string> = {
  weapon: 'bg-terraria-red/20 text-red-300 border-terraria-red/40',
  armor: 'bg-terraria-blue/20 text-blue-300 border-terraria-blue/40',
  material: 'bg-terraria-green/20 text-green-300 border-terraria-green/40',
  consumable: 'bg-yellow-900/30 text-yellow-300 border-yellow-600/40',
  accessory: 'bg-terraria-purple/20 text-purple-300 border-terraria-purple/40',
  tool: 'bg-terraria-panel text-terraria-muted border-terraria-border',
}

export default function ItemBadge({ name, type = 'material' }: ItemBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs border font-medium mx-0.5 ${typeColor[type]}`}
    >
      {name}
    </span>
  )
}
