# AIPlanet Intelligent Workflow Builder

A No-Code/Low-Code web application that enables users to visually create and interact with intelligent workflows. Connect User Queries, Knowledge Bases, and LLM Engines to build powerful RAG pipelines.

## Features
- **Visual Workflow Builder**: Drag-and-drop interface creating LLM chains.
- **Components**:
  - **User Query**: Input entry point.
  - **Knowledge Base**: PDF upload and RAG integration (ChromaDB context).
  - **LLM Engine**: Configurable GPT-4 / Gemini nodes with custom prompts.
  - **Output**: Chat response display.
- **Interactive Chat**: Test and run your workflows immediately in a chat interface.
- **Modern Design**: Premium Glassmorphism UI with Dark Mode.

## Tech Stack
- **Frontend**: React.js, React Flow, Vite, Vanilla CSS (Variables & Glassmorphism).
- **Backend**: FastAPI, Python, ChromaDB, LangChain/OpenAI (simulated if no keys).
- **Database**: PostgreSQL (Schematic), ChromaDB (Vector).

## Setup Instructions

### Frontend
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
   Access at `http://localhost:5173`.

### Backend
1. Navigate to backend directory:
   ```bash
   cd backend
   ```
2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: .\venv\Scripts\Activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run server:
   ```bash
   uvicorn main:app --reload
   ```
   Access API docs at `http://localhost:8000/docs`.

## Docker Setup
1. Build and run with Compose (Optional - create docker-compose.yml):
   ```bash
   docker-compose up --build
   ```

## Architecture
The application uses a separated Frontend-Backend architecture. 
- **Frontend** manages the Graph state (Nodes/Edges) and converts user interactions into a JSON workflow definition.
- **Backend** receives the workflow definition and executes it node-by-node using a traversal engine.

## Docker Deployment
1. **Build Images**:
   ```bash
   # Frontend
   cd frontend
   docker build -t aiplanet-frontend .

   # Backend
   cd ../backend
   docker build -t aiplanet-backend .
   ```

2. **Run with Docker Compose**:
   ```bash
   cd ..
   docker-compose up -d
   ```
   Access the app at `http://localhost:3000`.

## Kubernetes Deployment
1. **Prerequisites**: Ensure you have a running cluster (Minikube/EKS) and `kubectl` configured.
2. **Apply Manifests**:
   ```bash
   kubectl apply -f k8s/database-deployment.yaml
   kubectl apply -f k8s/backend-deployment.yaml
   kubectl apply -f k8s/frontend-deployment.yaml
   ```
3. **Access**:
   ```bash
   kubectl get services
   ```
   Use the External IP of the frontend service.

