import React, { useCallback, useRef } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  useReactFlow 
} from 'reactflow';
import 'reactflow/dist/style.css';

import QueryNode from './nodes/QueryNode';
import KBNode from './nodes/KBNode';
import LLMNode from './nodes/LLMNode';
import OutputNode from './nodes/OutputNode';

const nodeTypes = {
  input: QueryNode, // mapping 'input' type to QueryNode for dragging convenience
  query: QueryNode,
  knowledgeBase: KBNode,
  llmEngine: LLMNode,
  output: OutputNode,
};

const WorkflowCanvas = ({ 
  nodes, 
  edges, 
  onNodesChange, 
  onEdgesChange, 
  onConnect, 
  onNodeClick,
  onDrop,
  onDragOver,
  setReactFlowInstance
}) => {
  const reactFlowWrapper = useRef(null);

  return (
    <div className="flex-1 h-full w-full bg-[var(--color-bg-primary)]" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#334155" gap={20} />
        <Controls className="!bg-[var(--color-bg-secondary)] !border-[var(--color-border)]" />
        <MiniMap 
          nodeStrokeColor={(n) => {
            if (n.type === 'input') return '#3b82f6';
            if (n.type === 'knowledgeBase') return '#10b981';
            if (n.type === 'llmEngine') return '#8b5cf6';
            if (n.type === 'output') return '#f59e0b';
            return '#fff';
          }}
          nodeColor="#1e293b"
          maskColor="rgba(15, 23, 42, 0.6)"
          className="!bg-[var(--color-bg-secondary)] !border-[var(--color-border)]"
        />
      </ReactFlow>
    </div>
  );
};

export default WorkflowCanvas;
