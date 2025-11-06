import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { Plus, X, GripVertical } from 'lucide-react'
import Card from './Card'

const Column = ({ column, onDeleteColumn, onAddCard, onDeleteCard, isOverlay = false }) => {
  const {
    attributes,
    listeners,
    setNodeRef: setSortableRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: 'column',
    },
  })

  const { setNodeRef: setDroppableRef } = useDroppable({
    id: column.id,
    data: {
      type: 'column',
    },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  if (isDragging && !isOverlay) {
    return (
      <div
        ref={setSortableRef}
        style={style}
        className="w-full h-fit bg-white/5 border-2 border-dashed border-gray-300 rounded-xl opacity-50"
      />
    )
  }

  return (
    <div
      ref={setSortableRef}
      style={style}
      className={`w-full bg-white rounded-xl shadow-xl border-2 border-gray-300 ${isOverlay ? 'rotate-3 shadow-2xl scale-105' : ''
        }`}
    >
      {/* Column Header */}
      <div className="relative">
        <div className={`h-2 rounded-t-xl ${column.color}`} />
        <div
          {...attributes}
          {...listeners}
          className="flex items-center justify-between p-4 cursor-grab active:cursor-grabbing group bg-gradient-to-r from-gray-50 to-gray-100 rounded-t-xl border-b-2 border-gray-200"
        >
          <div className="flex items-center gap-3">
            <GripVertical size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
            <h3 className="font-bold text-gray-800 text-lg">{column.title}</h3>
            <div className={`px-3 py-1 rounded-full text-white text-xs font-bold shadow-sm ${column.color}`}>
              {column.cards.length}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onDeleteColumn(column.id)}
              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Cards Container */}
      <div
        ref={setDroppableRef}
        className="p-4 min-h-[200px] max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#d1d5db #f3f4f6'
        }}
      >
        <SortableContext items={column.cards.map(card => card.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {column.cards.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                index={index}
                columnColor={column.color}
                onDelete={onDeleteCard}
              />
            ))}
          </div>
        </SortableContext>

        {/* Add Card Button */}
        <button
          onClick={() => onAddCard(column.id)}
          className="w-full mt-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 border-2 border-dashed border-gray-300 hover:border-gray-400 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 text-gray-600 hover:text-gray-800 group shadow-sm hover:shadow-md"
        >
          <div className={`p-2 rounded-full transition-all group-hover:scale-110 ${column.color} text-white shadow-sm`}>
            <Plus size={16} />
          </div>
          <span className="font-semibold">Add a card</span>
        </button>
      </div>
    </div>
  )
}

export default Column