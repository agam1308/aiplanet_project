import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Database } from 'lucide-react';

const KBNode = ({ data, selected }) => {
  return (
    <div className={`p-4 rounded-xl border bg-[var(--color-bg-secondary)] shadow-lg min-w-[200px] transition-all
      ${selected ? 'border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/20' : 'border-[var(--color-border)]'}
    `}>
      <Handle 
        type="target" 
        position={Position.Left} 
        className="!bg-emerald-500 !w-3 !h-3 !border-2 !border-[var(--color-bg-secondary)]" 
      />
      
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
          <Database className="w-5 h-5 text-emerald-500" />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-white">Knowledge Base</h3>
          <p className="text-[10px] text-[var(--color-text-secondary)]">Wait for PDF...</p>
        </div>
      </div>

      <Handle 
        type="source" 
        position={Position.Right} 
        className="!bg-emerald-500 !w-3 !h-3 !border-2 !border-[var(--color-bg-secondary)]" 
      />
    </div>
  );
};

export default memo(KBNode);
