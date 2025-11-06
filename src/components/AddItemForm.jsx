import { useState } from 'react'
import { Plus } from 'lucide-react'

const AddItemForm = ({ onSubmit, onCancel, placeholder, buttonText, columnColor }) => {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) {
      onSubmit(value.trim())
      setValue('')
    }
  }

  // Extract focus ring color based on column color
  const getFocusRingColor = () => {
    if (!columnColor) return 'focus:ring-blue-500'
    
    if (columnColor.includes('red')) return 'focus:ring-red-500'
    if (columnColor.includes('yellow')) return 'focus:ring-yellow-500'
    if (columnColor.includes('blue')) return 'focus:ring-blue-500'
    if (columnColor.includes('green')) return 'focus:ring-green-500'
    if (columnColor.includes('purple')) return 'focus:ring-purple-500'
    if (columnColor.includes('teal')) return 'focus:ring-teal-500'
    
    return 'focus:ring-blue-500'
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 ${getFocusRingColor()} focus:border-transparent outline-none transition-all`}
          autoFocus
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={!value.trim()}
          className={`flex-1 ${columnColor ? columnColor : 'bg-blue-600 hover:bg-blue-700'} disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg`}
        >
          <Plus size={16} />
          {buttonText}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default AddItemForm