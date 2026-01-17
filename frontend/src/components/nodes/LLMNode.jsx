import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Brain } from 'lucide-react';

const LLMNode = ({ data, selected }) => {
  return (
    <div className={`p-4 rounded-xl border bg-[var(--color-bg-secondary)] shadow-lg min-w-[200px] transition-all
      ${selected ? 'border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/20' : 'border-[var(--color-border)]'}
    `}>
      <Handle 
        type="target" 
        position={Position.Left} 
        className="!bg-violet-500 !w-3 !h-3 !border-2 !border-[var(--color-bg-secondary)]" 
      />
      
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
          <Brain className="w-5 h-5 text-violet-500" />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-white">LLM Engine</h3>
          <p className="text-[10px] text-[var(--color-text-secondary)]">GPT/Gemini</p>
        </div>
      </div>

      <Handle 
        type="source" 
        position={Position.Right} 
        className="!bg-violet-500 !w-3 !h-3 !border-2 !border-[var(--color-bg-secondary)]" 
      />
    </div>
  );
};

export default memo(LLMNode);
