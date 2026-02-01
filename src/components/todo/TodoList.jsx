import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos }) {
  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    return new Date(b.createdAt) - new Date(a.createdAt)
  })
  
  return (
    <div className="divide-y divide-gray-200">
      {sortedTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}

export default TodoList