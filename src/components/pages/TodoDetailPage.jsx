import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTodos } from '../context/TodoContext'
import { Calendar, Tag, Flag, ArrowLeft, Edit, Trash2 } from 'lucide-react'

function TodoDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getTodoById, updateTodo, deleteTodo } = useTodos()
  const [todo, setTodo] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({})
  
  useEffect(() => {
    const foundTodo = getTodoById(id)
    if (foundTodo) {
      setTodo(foundTodo)
      setEditForm(foundTodo)
    } else {
      navigate('/todos')
    }
  }, [id, getTodoById, navigate])
  
  if (!todo) return null
  
  const handleUpdate = () => {
    updateTodo(id, editForm)
    setTodo(editForm)
    setIsEditing(false)
  }
  
  const handleDelete = () => {
    if (window.confirm('정말로 이 할일을 삭제하시겠습니까?')) {
      deleteTodo(id)
      navigate('/todos')
    }
  }
  
  const priorityColors = {
    '높음': 'text-red-600 bg-red-50',
    '보통': 'text-yellow-600 bg-yellow-50',
    '낮음': 'text-green-600 bg-green-50'
  }
  
  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => navigate('/todos')}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft size={20} />
        <span>목록으로 돌아가기</span>
      </button>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {isEditing ? (
          <div className="space-y-4">
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => setEditForm({...editForm, title: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-xl font-semibold"
            />
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({...editForm, description: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="3"
            />
            <div className="grid grid-cols-3 gap-4">
              <select
                value={editForm.category}
                onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="업무">업무</option>
                <option value="개인">개인</option>
                <option value="학습">학습</option>
                <option value="기타">기타</option>
              </select>
              <select
                value={editForm.priority}
                onChange={(e) => setEditForm({...editForm, priority: e.target.value})}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="높음">높음</option>
                <option value="보통">보통</option>
                <option value="낮음">낮음</option>
              </select>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                저장
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                취소
              </button>
            </div>
          </div>
        ) : (
          <>n            <div className="flex items-start justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-800">{todo.title}</h1>
              <div className="flex space-x-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <Edit size={20} />
                </button>
                <button
                  onClick={handleDelete}
                  className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
            
            {todo.description && (
              <p className="text-gray-600 mb-6">{todo.description}</p>
            )}
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Tag className="text-gray-400" size={18} />
                <span className="text-sm text-gray-500">카테고리:</span>
                <span className="px-2 py-1 bg-gray-100 rounded text-sm">{todo.category}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Flag className="text-gray-400" size={18} />
                <span className="text-sm text-gray-500">우선순위:</span>
                <span className={`px-2 py-1 rounded text-sm ${priorityColors[todo.priority]}`}>
                  {todo.priority}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Calendar className="text-gray-400" size={18} />
                <span className="text-sm text-gray-500">생성일:</span>
                <span className="text-sm">
                  {new Date(todo.createdAt).toLocaleDateString('ko-KR')}
                </span>
              </div>
              
              {todo.completedAt && (
                <div className="flex items-center space-x-2">
                  <Calendar className="text-gray-400" size={18} />
                  <span className="text-sm text-gray-500">완료일:</span>
                  <span className="text-sm">
                    {new Date(todo.completedAt).toLocaleDateString('ko-KR')}
                  </span>
                </div>
              )}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={(e) => {
                    updateTodo(id, { completed: e.target.checked })
                    setTodo({...todo, completed: e.target.checked})
                  }}
                  className="w-5 h-5 text-blue-500 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-gray-700">
                  {todo.completed ? '완료됨' : '진행중'}
                </span>
              </label>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoDetailPage