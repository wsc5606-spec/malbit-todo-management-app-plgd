import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './components/pages/HomePage'
import TodoListPage from './components/pages/TodoListPage'
import TodoDetailPage from './components/pages/TodoDetailPage'
import { TodoProvider } from './components/context/TodoContext'

function App() {
  return (
    <TodoProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/todos" element={<TodoListPage />} />
            <Route path="/todos/:id" element={<TodoDetailPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TodoProvider>
  )
}

export default App