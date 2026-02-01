import React, { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import { Plus } from 'lucide-react'

function QuickAdd() {
  const [title, setTitle] = useState('')
  const { addTodo } = useTodos()
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      addTodo({ title: title.trim() })
      setTitle('')
    }
  }
  
  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="빠른 할일 추가..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>추가</span>
        </button>
      </div>
    </form>
  )
}

export default QuickAdd