import React from 'react'
import { useTodos } from '../context/TodoContext'
import { Briefcase, User, BookOpen, MoreHorizontal } from 'lucide-react'

function CategoryStats() {
  const { todos } = useTodos()
  
  const categories = [
    { name: '업무', icon: Briefcase, color: 'bg-blue-100 text-blue-600' },
    { name: '개인', icon: User, color: 'bg-green-100 text-green-600' },
    { name: '학습', icon: BookOpen, color: 'bg-purple-100 text-purple-600' },
    { name: '기타', icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600' }
  ]
  
  const getCategoryCount = (category) => {
    return todos.filter(todo => todo.category === category && !todo.completed).length
  }
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {categories.map(({ name, icon: Icon, color }) => {
        const count = getCategoryCount(name)
        return (
          <div key={name} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${color}`}>
                <Icon size={20} />
              </div>
              <span className="text-2xl font-semibold text-gray-800">{count}</span>
            </div>
            <p className="text-sm text-gray-600">{name}</p>
          </div>
        )
      })}
    </div>
  )
}

export default CategoryStats