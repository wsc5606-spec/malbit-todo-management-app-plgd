import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, List } from 'lucide-react'

function Navigation() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          <Link
            to="/"
            className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
              isActive('/') 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Home size={20} />
            <span className="font-medium">홈</span>
          </Link>
          <Link
            to="/todos"
            className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
              isActive('/todos') 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <List size={20} />
            <span className="font-medium">전체 목록</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation