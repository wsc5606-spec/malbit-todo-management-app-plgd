import React from 'react'
import { CheckSquare } from 'lucide-react'

function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <CheckSquare className="text-blue-500" size={28} />
            <h1 className="text-xl font-bold text-gray-800">심플 투두</h1>
          </div>
          <span className="text-sm text-gray-500">효율적인 할일 관리</span>
        </div>
      </div>
    </header>
  )
}

export default Header