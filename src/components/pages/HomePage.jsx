import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTodos } from '../context/TodoContext'
import QuickAdd from '../todo/QuickAdd'
import TodayTodoSummary from '../todo/TodayTodoSummary'
import CategoryStats from '../todo/CategoryStats'
import { ArrowRight } from 'lucide-react'

function HomePage() {
  const navigate = useNavigate()
  const { todos } = useTodos()
  
  const todayTodos = todos.filter(todo => !todo.completed).slice(0, 3)
  const totalCount = todos.length
  const completedCount = todos.filter(todo => todo.completed).length
  
  return (
    <div className="space-y-6">
      <div className="text-center py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">오늘의 할일</h2>
        <p className="text-gray-600">
          {new Date().toLocaleDateString('ko-KR', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
          })}
        </p>
      </div>
      
      <QuickAdd />
      
      {totalCount > 0 && (
        <div className="bg-blue-50 rounded-lg p-4 text-center">
          <p className="text-blue-700 font-medium">
            전체 {totalCount}개 중 {completedCount}개 완료
          </p>
          <div className="mt-2 bg-blue-100 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}
      
      <TodayTodoSummary todos={todayTodos} />
      
      <CategoryStats />
      
      <div className="text-center pt-4">
        <button
          onClick={() => navigate('/todos')}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          <span>전체 목록 보기</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  )
}

export default HomePage