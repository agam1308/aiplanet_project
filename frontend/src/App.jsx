import React, { useState, useCallback, useRef } from 'react';
import { ReactFlowProvider, useNodesState, useEdgesState, addEdge } from 'reactflow';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import WorkflowCanvas from './components/WorkflowCanvas';
import NodeConfigPanel from './components/NodeConfigPanel';
import ChatInterface from './components/ChatInterface';
import { v4 as uuidv4 } from 'uuid'; // need to install uuid or use random string

// Simple ID generator
const generateId = () => `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

const initialNodes = [
  {
    id: 'start-node',
    type: 'input',
    data: { label: 'User Query' },
    position: { x: 100, y: 300 },
  },
  {
    id: 'output-node',
    type: 'output',
    data: { label: 'Output' },
    position: { x: 800, y: 300 },
  }
];

function AppContent() {
  const [activeTab, setActiveTab] = useState('builder'); // 'builder' or 'chat'
  
  // React Flow State
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);

  // Chat State
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const dataString = event.dataTransfer.getData('application/nodedata');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      
      const newNode = {
        id: generateId(),
        type,
        position,
        data: JSON.parse(dataString),
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeClick = (event, node) => {
    setSelectedNode(node);
  };

  const updateNodeData = (id, newData) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          // Create new node object with updated data
          const updatedNode = { ...node, data: newData };
          
          // Also update selected node if it matches, to reflect changes in the panel immediately
          if (selectedNode && selectedNode.id === id) {
             // We need to be careful not to cause an infinite loop or render issue here
             // usually we might use a useEffect for this, but simplistic approach:
             setSelectedNode(updatedNode);
          }
          return updatedNode;
        }
        return node;
      })
    );
  };

  const handleSendMessage = async (text) => {
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setIsLoading(true);

    try {
      // --- Client-Side Simulation Logic ---
      
      // 1. Find Start and End Nodes
      // 'input' type corresponds to User Query
      // 'output' type corresponds to Output
      const inputNode = nodes.find(n => n.type === 'input');
      const outputNode = nodes.find(n => n.type === 'output');

      if (!inputNode) {
        throw new Error("Missing 'User Query' node.");
      }
      if (!outputNode) {
        throw new Error("Missing 'Output' node.");
      }

      // 2. Build Adjacency List for Graph Traversal
      const adj = {};
      edges.forEach(edge => {
        if (!adj[edge.source]) adj[edge.source] = [];
        adj[edge.source].push(edge.target);
      });

      // 3. BFS to check valid path and collect interactions
      const queue = [inputNode.id];
      const visited = new Set();
      let pathFound = false;
      const pathNodes = []; 

      // Simple BFS to find if we can reach output
      // Note: This is a linear path check. For complex graphs, we'd need a topological sort or execution engine.
      while (queue.length > 0) {
        const currId = queue.shift();
        if (visited.has(currId)) continue;
        visited.add(currId);
        
        const node = nodes.find(n => n.id === currId);
        if (node) pathNodes.push(node);

        if (currId === outputNode.id) {
          pathFound = true;
          break; 
        }

        if (adj[currId]) {
          queue.push(...adj[currId]);
        }
      }

      if (!pathFound) {
         throw new Error("Workflow is invalid: No path from 'User Query' to 'Output'. Please connect the nodes.");
      }

      // 4. Simulate Processing based on Path
      let responseText = "";
      
      // Identify components in the path
      const llmNode = pathNodes.find(n => n.type === 'llmEngine');
      const kbNode = pathNodes.find(n => n.type === 'knowledgeBase');

      // Construct simulated response
      if (kbNode) {
         responseText += "🔍 **Context Retrieved**:\nFound 3 relevant chunks in knowledge base.\n\n";
      }

      if (llmNode) {
         const model = llmNode.data.model || 'gpt-4';
         const prompt = llmNode.data.prompt || 'You are a helpful assistant...';
         
         responseText += `🤖 **${model} Response**:\n`;
         responseText += `(System Prompt: "${prompt.substring(0, 40)}${prompt.length > 40 ? '...' : ''}")\n\n`;
         responseText += `Here is a simulated answer to your query: "${text}".\n\nThe workflow successfully processed your input through the ${model} engine.`;
      } else {
         // Direct connection or no LLM
         responseText += `⏩ **Pass-through**: ${text}`;
      }
      
      // Simulate network delay for realism
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: 'assistant', content: responseText }]);
        setIsLoading(false);
      }, 1000);

    } catch (error) {
      // Return error to chat
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: 'assistant', content: `❌ ${error.message}` }]);
        setIsLoading(false);
      }, 500); 
    }
  };

  const handleRun = () => {
    setActiveTab('chat');
  };

  const handleDeleteNode = (id) => {
    setNodes((nds) => nds.filter((node) => node.id !== id));
    setSelectedNode(null);
  };

  return (
    <div className="flex flex-col h-screen text-[var(--color-text-primary)] font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} onRun={handleRun} />
      
      <main className="flex-1 flex overflow-hidden">
        {activeTab === 'builder' ? (
          <>
            <Sidebar />
            <WorkflowCanvas 
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onDrop={onDrop}
              onDragOver={onDragOver}
              setReactFlowInstance={setReactFlowInstance}
            />
            <NodeConfigPanel 
              selectedNode={selectedNode} 
              setSelectedNode={setSelectedNode}
              updateNodeData={updateNodeData}
              onDeleteNode={handleDeleteNode}
            />
          </>
        ) : (
          <div className="w-full h-full max-w-5xl mx-auto border-x border-[var(--color-border)] shadow-2xl">
            <ChatInterface 
              messages={messages} 
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppContent />
    </ReactFlowProvider>
  );
}
