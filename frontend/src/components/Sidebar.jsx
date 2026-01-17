import React from 'react';
import { MessageCircle, Database, Brain, ArrowRightCircle } from 'lucide-react';

const nodeTypes = [
  {
    type: 'input', // React Flow type
    label: 'User Query',
    data: { label: 'User Query' }, // Default data
    icon: MessageCircle,
    color: '#3b82f6',
    description: 'Entry point for user questions'
  },
  {
    type: 'knowledgeBase',
    label: 'Knowledge Base',
    data: { label: 'Knowledge Base' },
    icon: Database,
    color: '#10b981',
    description: 'Upload docs & retrieve context'
  },
  {
    type: 'llmEngine',
    label: 'LLM Engine',
    data: { label: 'LLM Engine' },
    icon: Brain,
    color: '#8b5cf6',
    description: 'Process query with GPT/Gemini'
  },
  {
    type: 'output',
    label: 'Output',
    data: { label: 'Output' },
    icon: ArrowRightCircle,
    color: '#f59e0b',
    description: 'Display response to user'
  }
];

const Sidebar = () => {
  const onDragStart = (event, nodeType, nodeData) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/nodedata', JSON.stringify(nodeData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-80 border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col">
      <div className="p-5 border-b border-[var(--color-border)]">
        <h2 className="text-lg font-semibold font-display">Components</h2>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          Drag cards to the canvas
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {nodeTypes.map((node) => (
          <div
            key={node.type}
            className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] hover:border-[var(--color-accent)] cursor-grab transition-all shadow-sm hover:shadow-md group"
            onDragStart={(event) => onDragStart(event, node.type, node.data)}
            draggable
          >
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ backgroundColor: `${node.color}20` }}
              >
                <node.icon className="w-5 h-5" style={{ color: node.color }} />
              </div>
              <span className="font-medium">{node.label}</span>
            </div>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {node.description}
            </p>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
