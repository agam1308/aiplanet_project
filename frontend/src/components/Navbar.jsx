import React from 'react';
import { Layers, MessageSquare, Play, Box } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab, onRun }) => {
  return (
    <nav className="h-16 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[var(--gradient-primary)] flex items-center justify-center shadow-glow">
          <Layers className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold font-display tracking-tight">AIPlanet</h1>
      </div>

      <div className="flex bg-[var(--color-bg-tertiary)] p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('builder')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
            activeTab === 'builder'
              ? 'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          }`}
        >
          <Box className="w-4 h-4" />
          Builder
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
            activeTab === 'chat'
              ? 'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Chat
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={onRun}
          className="btn btn-primary gap-2"
        >
          <Play className="w-4 h-4 fill-current" />
          Run Workflow
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
