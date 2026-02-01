import React, { useState, useMemo } from 'react'
import { useTodos } from '../context/TodoContext'
import TodoList from '../todo/TodoList'
import TodoForm from '../todo/TodoForm'
import CategoryFilter from '../todo/CategoryFilter'
import { Plus, Search } from 'lucide-react'

function TodoListPage() {
  const { todos } = useTodos()
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState({ category: '전체', status: '전체' })
  const [searchTerm, setSearchTerm] = useState('')
  
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesCategory = filter.category === '전체' || todo.category === filter.category
      const matchesStatus = filter.status === '전체' || 
        (filter.status === '진행중' && !todo.completed) ||
        (filter.status === '완료' && todo.completed)
      const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        todo.description.toLowerCase().includes(searchTerm.toLowerCase())
      
      return matchesCategory && matchesStatus && matchesSearch
    })
  }, [todos, filter, searchTerm])
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">할일 목록</h1>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus size={20} />
          <span>새 할일 추가</span>
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="할일 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <CategoryFilter filter={filter} setFilter={setFilter} />
        </div>
        
        {filteredTodos.length > 0 ? (
          <TodoList todos={filteredTodos} />
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">할일이 없습니다.</p>
            <p className="text-sm mt-2">새로운 할일을 추가해보세요!</p>
          </div>
        )}
      </div>
      
      {showForm && (
        <TodoForm onClose={() => setShowForm(false)} />
      )}
    </div>
  )
}

export default TodoListPage