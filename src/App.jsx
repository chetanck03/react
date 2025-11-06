
import { Toaster } from 'react-hot-toast'
import KanbanBoard from './components/KanbanBoard'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(99, 102, 241, 0.1) 2px, transparent 0), radial-gradient(circle at 75px 75px, rgba(34, 197, 94, 0.1) 2px, transparent 0)`,
          backgroundSize: '100px 100px'
        }} />
      </div>
      <div className="container mx-auto px-2 md:px-4 py-4 md:py-8 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2 tracking-tight">
            Kanban Board
          </h1>
          <p className="text-gray-600 text-lg font-medium">
            Organize your tasks with drag & drop simplicity ✨
          </p>
        </div>
        <KanbanBoard />
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#ffffff',
            color: '#1f2937',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          },
        }}
      />
    </div>
  )
}

export default App
