import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { MessageCircle } from 'lucide-react';

const QueryNode = ({ data, selected }) => {
  return (
    <div className={`p-4 rounded-xl border bg-[var(--color-bg-secondary)] shadow-lg min-w-[200px] transition-all
      ${selected ? 'border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/20' : 'border-[var(--color-border)]'}
    `}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <MessageCircle className="w-5 h-5 text-blue-500" />
        </div>
        <div>
          <h3 className="font-semibold text-sm text-white">User Query</h3>
          <p className="text-[10px] text-[var(--color-text-secondary)]">Input</p>
        </div>
      </div>
      
      {/* Output Handle */}
      <Handle 
        type="source" 
        position={Position.Right} 
        className="!bg-blue-500 !w-3 !h-3 !border-2 !border-[var(--color-bg-secondary)]" 
      />
    </div>
  );
};

export default memo(QueryNode);
