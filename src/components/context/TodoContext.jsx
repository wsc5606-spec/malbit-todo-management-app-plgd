import React, { createContext, useContext, useState, useEffect } from 'react'

const TodoContext = createContext()

export function useTodos() {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodos must be used within TodoProvider')
  }
  return context
}

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (todo) => {
    const newTodo = {
      id: Date.now().toString(),
      title: todo.title,
      description: todo.description || '',
      category: todo.category || '기타',
      priority: todo.priority || '보통',
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
      dueDate: todo.dueDate || null
    }
    setTodos(prev => [...prev, newTodo])
  }

  const updateTodo = (id, updates) => {
    setTodos(prev => prev.map(todo => {
      if (todo.id === id) {
        const updatedTodo = { ...todo, ...updates }
        if (updates.completed && !todo.completed) {
          updatedTodo.completedAt = new Date().toISOString()
        } else if (!updates.completed && todo.completed) {
          updatedTodo.completedAt = null
        }
        return updatedTodo
      }
      return todo
    }))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const getTodoById = (id) => {
    return todos.find(todo => todo.id === id)
  }

  const value = {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    getTodoById
  }

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  )
}

export default TodoContext