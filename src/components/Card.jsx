import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { X, GripVertical } from 'lucide-react'

const Card = ({ card, onDelete, isOverlay = false, index, columnColor }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: 'card',
    },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  // Get hover border color based on column color
  const getHoverBorderColor = () => {
    if (!columnColor) return 'hover:border-blue-300'
    
    if (columnColor.includes('red')) return 'hover:border-red-300'
    if (columnColor.includes('yellow')) return 'hover:border-yellow-300'
    if (columnColor.includes('blue')) return 'hover:border-blue-300'
    if (columnColor.includes('green')) return 'hover:border-green-300'
    if (columnColor.includes('purple')) return 'hover:border-purple-300'
    if (columnColor.includes('teal')) return 'hover:border-teal-300'
    
    return 'hover:border-blue-300'
  }

  if (isDragging && !isOverlay) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-3 opacity-50"
      />
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-white rounded-xl shadow-sm hover:shadow-lg border-2 border-gray-200 ${getHoverBorderColor()} transition-all duration-200 ${
        isOverlay ? 'rotate-3 shadow-2xl scale-105' : ''
      }`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className={`w-6 h-6 ${columnColor} text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm`}>
              {(index || 0) + 1}
            </div>
            <div
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing touch-none"
            >
              <GripVertical size={14} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
            </div>
          </div>
          <div
            {...attributes}
            {...listeners}
            className="flex-1 cursor-grab active:cursor-grabbing touch-none"
          >
            <h4 className="text-gray-800 font-semibold text-sm leading-relaxed">
              {card.title}
            </h4>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(card.id)
            }}
            onTouchStart={(e) => {
              e.stopPropagation()
            }}
            className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-all duration-200 flex-shrink-0 touch-auto"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Card