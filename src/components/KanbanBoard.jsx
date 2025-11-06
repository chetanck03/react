import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  MouseSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable'
import { Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import Column from './Column'
import Card from './Card'
import Modal from './Modal'
import AddItemForm from './AddItemForm'

const KanbanBoard = () => {
  const [columns, setColumns] = useState([
    {
      id: 'backlog',
      title: 'Backlog',
      color: 'bg-gradient-to-r from-red-500 to-pink-500',
      cards: [
        { id: 'card-1', title: 'Email Campaign' },
        { id: 'card-2', title: 'Onboarding Campaign' },
        { id: 'card-3', title: 'Promo Recording' },
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      color: 'bg-gradient-to-r from-yellow-500 to-orange-500',
      cards: [
        { id: 'card-4', title: 'Blog: Keeping Focus While Working Remotely' },
        { id: 'card-5', title: 'Monthly Newsletter' },
        { id: 'card-6', title: 'Feature Page' },
        { id: 'card-7', title: 'Customer Feedback Page' },
      ]
    },
    {
      id: 'review',
      title: 'Review',
      color: 'bg-gradient-to-r from-blue-500 to-indigo-500',
      cards: [
        { id: 'card-8', title: 'Post: How to Organize Remote Meetings' },
        { id: 'card-9', title: 'Black Friday Banner' },
      ]
    },
    {
      id: 'done',
      title: 'Done',
      color: 'bg-gradient-to-r from-green-500 to-emerald-500',
      cards: [
        { id: 'card-10', title: 'Trial Emails' },
        { id: 'card-11', title: 'Daunting Campaign' },
        { id: 'card-12', title: 'Website Redesign' },
      ]
    }
  ])

  const [activeId, setActiveId] = useState(null)
  const [showColumnModal, setShowColumnModal] = useState(false)
  const [showCardModal, setShowCardModal] = useState(false)
  const [selectedColumnId, setSelectedColumnId] = useState(null)

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 8,
      },
    }),
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const colors = [
    'bg-gradient-to-r from-red-500 to-pink-500',
    'bg-gradient-to-r from-yellow-500 to-orange-500',
    'bg-gradient-to-r from-blue-500 to-indigo-500',
    'bg-gradient-to-r from-green-500 to-emerald-500',
    'bg-gradient-to-r from-purple-500 to-violet-500',
    'bg-gradient-to-r from-teal-500 to-cyan-500',
  ]

  const addColumn = (title) => {
    const newColumn = {
      id: `column-${Date.now()}`,
      title,
      color: colors[columns.length % colors.length],
      cards: []
    }
    setColumns([...columns, newColumn])
    setShowColumnModal(false)
    toast.success(`Column "${title}" created successfully!`)
  }

  const deleteColumn = (columnId) => {
    const column = columns.find(col => col.id === columnId)
    setColumns(columns.filter(col => col.id !== columnId))
    toast.success(`Column "${column?.title}" deleted successfully!`)
  }

  const addCard = (columnId, title) => {
    const newCard = {
      id: `card-${Date.now()}`,
      title
    }
    setColumns(columns.map(col =>
      col.id === columnId
        ? { ...col, cards: [...col.cards, newCard] }
        : col
    ))
    setShowCardModal(false)
    setSelectedColumnId(null)
    toast.success(`Card "${title}" added successfully!`)
  }

  const deleteCard = (cardId) => {
    const card = columns.flatMap(col => col.cards).find(c => c.id === cardId)
    setColumns(columns.map(col => ({
      ...col,
      cards: col.cards.filter(card => card.id !== cardId)
    })))
    toast.success(`Card "${card?.title}" deleted successfully!`)
  }

  const openAddCardModal = (columnId) => {
    setSelectedColumnId(columnId)
    setShowCardModal(true)
  }

  const findContainer = (id) => {
    if (columns.find(col => col.id === id)) {
      return id
    }

    return columns.find(col =>
      col.cards.find(card => card.id === id)
    )?.id
  }

  const handleDragStart = (event) => {
    setActiveId(event.active.id)
  }

  const handleDragOver = (event) => {
    const { active, over } = event

    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const isActiveACard = active.data.current?.type === 'card'
    const isOverACard = over.data.current?.type === 'card'
    const isOverAColumn = over.data.current?.type === 'column'

    if (!isActiveACard) return

    // Card over card
    if (isActiveACard && isOverACard) {
      const activeContainer = findContainer(activeId)
      const overContainer = findContainer(overId)

      if (!activeContainer || !overContainer) return

      if (activeContainer !== overContainer) {
        setColumns(columns => {
          const activeItems = columns.find(col => col.id === activeContainer)?.cards || []
          const overItems = columns.find(col => col.id === overContainer)?.cards || []

          const activeIndex = activeItems.findIndex(item => item.id === activeId)
          const overIndex = overItems.findIndex(item => item.id === overId)

          const activeCard = activeItems[activeIndex]

          return columns.map(col => {
            if (col.id === activeContainer) {
              return {
                ...col,
                cards: col.cards.filter(card => card.id !== activeId)
              }
            } else if (col.id === overContainer) {
              return {
                ...col,
                cards: [
                  ...col.cards.slice(0, overIndex),
                  activeCard,
                  ...col.cards.slice(overIndex)
                ]
              }
            }
            return col
          })
        })
      }
    }

    // Card over column
    if (isActiveACard && isOverAColumn) {
      const activeContainer = findContainer(activeId)

      if (!activeContainer) return

      if (activeContainer !== overId) {
        setColumns(columns => {
          const activeItems = columns.find(col => col.id === activeContainer)?.cards || []
          const activeIndex = activeItems.findIndex(item => item.id === activeId)
          const activeCard = activeItems[activeIndex]

          return columns.map(col => {
            if (col.id === activeContainer) {
              return {
                ...col,
                cards: col.cards.filter(card => card.id !== activeId)
              }
            } else if (col.id === overId) {
              return {
                ...col,
                cards: [...col.cards, activeCard]
              }
            }
            return col
          })
        })
      }
    }
  }

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (!over) {
      setActiveId(null)
      return
    }

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) {
      setActiveId(null)
      return
    }

    const isActiveAColumn = active.data.current?.type === 'column'
    const isActiveACard = active.data.current?.type === 'card'

    // Column reordering
    if (isActiveAColumn) {
      const activeColumnIndex = columns.findIndex(col => col.id === activeId)
      const overColumnIndex = columns.findIndex(col => col.id === overId)

      setColumns(arrayMove(columns, activeColumnIndex, overColumnIndex))
    }

    // Card reordering within same column
    if (isActiveACard) {
      const activeContainer = findContainer(activeId)
      const overContainer = findContainer(overId)

      if (activeContainer && overContainer && activeContainer === overContainer) {
        setColumns(columns => {
          return columns.map(col => {
            if (col.id === activeContainer) {
              const activeIndex = col.cards.findIndex(card => card.id === activeId)
              const overIndex = col.cards.findIndex(card => card.id === overId)

              return {
                ...col,
                cards: arrayMove(col.cards, activeIndex, overIndex)
              }
            }
            return col
          })
        })
      }
    }

    setActiveId(null)
  }

  const activeColumn = columns.find(col => col.id === activeId)
  const activeCard = columns
    .flatMap(col => col.cards)
    .find(card => card.id === activeId)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 pb-6 min-h-[calc(100vh-200px)]">
        <SortableContext items={columns.map(col => col.id)} strategy={horizontalListSortingStrategy}>
          {columns.map(column => (
            <Column
              key={column.id}
              column={column}
              onDeleteColumn={deleteColumn}
              onAddCard={openAddCardModal}
              onDeleteCard={deleteCard}
            />
          ))}
        </SortableContext>

        <button
          onClick={() => setShowColumnModal(true)}
          className="w-full h-fit bg-white border-2 border-dashed border-gray-300 hover:border-gray-400 rounded-xl p-6 transition-all duration-200 flex items-center justify-center gap-3 text-gray-500 hover:text-gray-700 group hover:shadow-md"
        >
          <div className="p-2 bg-gray-100 group-hover:bg-gray-200 rounded-full transition-colors">
            <Plus size={20} />
          </div>
          <span className="font-medium">Add another list</span>
        </button>
      </div>

      {/* Add Column Modal */}
      <Modal
        isOpen={showColumnModal}
        onClose={() => setShowColumnModal(false)}
        title="Create New Column"
        columnInfo={{
          title: "New Column",
          color: colors[columns.length % colors.length]
        }}
      >
        <div className="space-y-4">

          <AddItemForm
            onSubmit={addColumn}
            onCancel={() => setShowColumnModal(false)}
            placeholder="Enter column title..."
            buttonText="Create Column"
            columnColor={colors[columns.length % colors.length]}
          />
        </div>
      </Modal>

      {/* Add Card Modal */}
      <Modal
        isOpen={showCardModal}
        onClose={() => {
          setShowCardModal(false)
          setSelectedColumnId(null)
        }}
        title="Add New Card"
        columnInfo={selectedColumnId ? columns.find(col => col.id === selectedColumnId) : null}
      >
        <AddItemForm
          onSubmit={(title) => addCard(selectedColumnId, title)}
          onCancel={() => {
            setShowCardModal(false)
            setSelectedColumnId(null)
          }}
          placeholder="Enter card title..."
          buttonText="Add Card"
          columnColor={selectedColumnId ? columns.find(col => col.id === selectedColumnId)?.color : null}
        />
      </Modal>

      <DragOverlay>
        {activeColumn && (
          <Column
            column={activeColumn}
            onDeleteColumn={() => { }}
            onAddCard={() => { }}
            onDeleteCard={() => { }}
            isOverlay
          />
        )}
        {activeCard && (
          <Card
            card={activeCard}
            onDelete={() => { }}
            isOverlay
            columnColor={columns.find(col => col.cards.some(c => c.id === activeCard.id))?.color}
          />
        )}
      </DragOverlay>
    </DndContext>
  )
}

export default KanbanBoard