from typing import List, Dict, Any
from app.services.llm_service import generate_response
from app.services.vector_store import query_vector_store

async def run_workflow(query: str, nodes: List[Dict], edges: List[Dict]) -> str:
    # 1. Find Start Node (User Query)
    start_node = next((n for n in nodes if n.type == 'input'), None)
    if not start_node:
        return "Error: No User Query node found."

    current_node = start_node
    context_data = {}
    current_output = query

    # Simple execution engine (follows edges)
    # Limitation: Handles linear paths or simple joins.
    # We maintain a 'current_output' which is passed to the next node.
    
    # Max steps to prevent infinite loops
    steps = 0
    while steps < 20:
        steps += 1
        
        # Find next connection
        # Find edge starting from current_node.id
        outgoing_edge = next((e for e in edges if e.source == current_node.id), None)
        
        if not outgoing_edge:
            # End of flow
            break
            
        next_node_id = outgoing_edge.target
        next_node = next((n for n in nodes if n.id == next_node_id), None)
        
        if not next_node:
            break
            
        # Execute Next Node
        if next_node.type == 'knowledgeBase':
            # Retrieve relevant documents
            # Assuming query is current_output (passed from input)
            retrieved_text = await query_vector_store(current_output)
            context_data['context'] = retrieved_text
            # Pass query through, context is side-loaded
            current_output = current_output 
            
        elif next_node.type == 'llmEngine':
            # Generate response
            # efficient prompt construction
            prompt_template = next_node.data.get('prompt', '')
            model_name = next_node.data.get('model', 'gpt-3.5-turbo')
            
            context = context_data.get('context', '')
            
            response = await generate_response(
                query=current_output, 
                context=context, 
                model=model_name, 
                system_prompt=prompt_template
            )
            current_output = response
            
        elif next_node.type == 'output':
            # Just display
            return current_output
            
        current_node = next_node

    return current_output
