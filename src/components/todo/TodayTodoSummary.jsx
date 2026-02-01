import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Circle } from 'lucide-react'
import { useTodos } from '../context/TodoContext'

function TodayTodoSummary({ todos }) {
  const navigate = useNavigate()
  const { updateTodo } = useTodos()
  
  if (todos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
        <p className="text-gray-500">오늘 할일이 없습니다.</p>
        <p className="text-sm text-gray-400 mt-1">새로운 할일을 추가해보세요!</p>
      </div>
    )
  }
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-800 mb-3">오늘의 할일 미리보기</h3>
      <div className="space-y-2">
        {todos.map(todo => (
          <div
            key={todo.id}
            className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => navigate(`/todos/${todo.id}`)}
          >
            <div className="flex items-center space-x-3">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  updateTodo(todo.id, { completed: !todo.completed })
                }}
                className="text-gray-400 hover:text-blue-500 transition-colors"
              >
                {todo.completed ? (
                  <CheckCircle2 size={20} className="text-blue-500" />
                ) : (
                  <Circle size={20} />
                )}
              </button>
              <span className={todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}>
                {todo.title}
              </span>
            </div>
            <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">
              {todo.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TodayTodoSummary