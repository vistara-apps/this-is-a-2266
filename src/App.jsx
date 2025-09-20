import React, { useState, useCallback } from 'react';
import FlowCanvas from './components/FlowCanvas';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { FlowProvider } from './context/FlowContext';

function App() {
  const [sidebarView, setSidebarView] = useState('palette');

  return (
    <FlowProvider>
      <div className="h-screen w-screen flex flex-col overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar view={sidebarView} onViewChange={setSidebarView} />
          <div className="flex-1 relative">
            <FlowCanvas />
          </div>
        </div>
      </div>
    </FlowProvider>
  );
}

export default App;