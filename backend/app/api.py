from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from app.services.workflow_engine import run_workflow
from app.services.vector_store import process_document

router = APIRouter()

class Node(BaseModel):
    id: str
    type: str
    data: Dict[str, Any]

class Edge(BaseModel):
    id: str
    source: str
    target: str

class WorkflowRequest(BaseModel):
    query: str
    nodes: List[Node]
    edges: List[Edge]

@router.get("/health")
async def health_check():
    return {"status": "ok"}

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    try:
        doc_id = await process_document(file)
        return {"id": doc_id, "filename": file.filename, "message": "Document processed successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/workflow/run")
async def execute_workflow(request: WorkflowRequest):
    try:
        result = await run_workflow(request.query, request.nodes, request.edges)
        return {"response": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
