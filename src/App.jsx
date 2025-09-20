import React from 'react'
import FlowBuilder from './components/FlowBuilder'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

function App() {
  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 relative">
          <FlowBuilder />
        </div>
      </div>
    </div>
  )
}

export default App