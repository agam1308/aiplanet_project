import chromadb
import fitz  # PyMuPDF
from fastapi import UploadFile
import os

# Initialize Chroma Client
# In production, use persistent storage path
chroma_client = chromadb.Client() 
collection = chroma_client.create_collection(name="documents")

async def process_document(file: UploadFile) -> str:
    # 1. Read PDF
    content = await file.read()
    
    # Save temporarily to process with fitz (needs path or bytes stream)
    # fitz can open from bytes
    doc = fitz.open(stream=content, filetype="pdf")
    
    text = ""
    for page in doc:
        text += page.get_text()
        
    # 2. Chunking (Simple)
    chunk_size = 1000
    chunks = [text[i:i+chunk_size] for i in range(0, len(text), chunk_size)]
    
    # 3. Embedding & Storing
    # For demo, using default chroma embedding (all-MiniLM-L6-v2) or mock if failed
    # We add documents to collection
    ids = [f"{file.filename}_{i}" for i in range(len(chunks))]
    metadatas = [{"source": file.filename, "chunk": i} for i in range(len(chunks))]
    
    collection.add(
        documents=chunks,
        metadatas=metadatas,
        ids=ids
    )
    
    return str(len(chunks))

async def query_vector_store(query: str, n_results: int = 2) -> str:
    results = collection.query(
        query_texts=[query],
        n_results=n_results
    )
    
    # Combine results
    if results['documents']:
        return "\n\n".join(results['documents'][0])
    return ""
