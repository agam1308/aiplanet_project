import React from 'react';
import { Settings, X, Trash2 } from 'lucide-react';

const NodeConfigPanel = ({ selectedNode, setSelectedNode, updateNodeData, onDeleteNode }) => {
  if (!selectedNode) {
    return (
      <aside className="w-80 border-l border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-5 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center mb-4 text-[var(--color-text-secondary)]">
          <Settings className="w-8 h-8 opacity-50" />
        </div>
        <h3 className="text-lg font-medium text-[var(--color-text-secondary)]">Configuration</h3>
        <p className="text-sm text-[var(--color-text-secondary)] mt-2">
          Select a node to configure its properties.
        </p>
      </aside>
    );
  }

  const handleChange = (key, value) => {
    updateNodeData(selectedNode.id, { ...selectedNode.data, [key]: value });
  };

  return (
    <aside className="w-80 border-l border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col h-full">
      <div className="p-5 border-b border-[var(--color-border)] flex items-center justify-between">
        <h2 className="text-lg font-semibold font-display">
          {selectedNode.type === 'input' ? 'User Query' : 
           selectedNode.type === 'knowledgeBase' ? 'Knowledge Base' :
           selectedNode.type === 'llmEngine' ? 'LLM Engine' : 
           selectedNode.type === 'output' ? 'Output' : 'Configuration'}
        </h2>
        <button 
          onClick={() => setSelectedNode(null)}
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5 space-y-6 flex-1 overflow-y-auto">
        
        {/* Common ID field */}
        <div>
          <label className="block text-xs font-semibold uppercase text-[var(--color-text-secondary)] mb-2">
            Node ID
          </label>
          <input 
            type="text" 
            value={selectedNode.id} 
            disabled 
            className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text-secondary)]"
          />
        </div>

        {/* Knowledge Base Config */}
        {selectedNode.type === 'knowledgeBase' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Document</label>
              <div className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-4 text-center hover:border-[var(--color-accent)] transition-colors cursor-pointer bg-[var(--color-bg-tertiary)]/50">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Drag & drop PDF here or click to upload
                </p>
                <input type="file" className="hidden" />
              </div>
            </div>
          </div>
        )}

        {/* LLM Engine Config */}
        {selectedNode.type === 'llmEngine' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Model Name</label>
              <select 
                className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:border-[var(--color-accent)] outline-none"
                value={selectedNode.data.model || 'gpt-4'}
                onChange={(e) => handleChange('model', e.target.value)}
              >
                <option value="gpt-4">OpenAI GPT-4</option>
                <option value="gpt-3.5-turbo">OpenAI GPT-3.5</option>
                <option value="gemini-pro">Google Gemini Pro</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">System Prompt</label>
              <textarea 
                className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm h-32 resize-none focus:border-[var(--color-accent)] outline-none"
                placeholder="You are a helpful assistant..."
                value={selectedNode.data.prompt || ''}
                onChange={(e) => handleChange('prompt', e.target.value)}
              />
            </div>
          </div>
        )}
        
      </div>
      
      <div className="p-5 border-t border-[var(--color-border)]">
        <button
          onClick={() => onDeleteNode(selectedNode.id)}
          className="w-full flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/50 py-2 rounded-lg transition-colors text-sm font-medium"
        >
          <Trash2 className="w-4 h-4" />
          Delete Node
        </button>
      </div>
    </aside>
  );
};

export default NodeConfigPanel;
