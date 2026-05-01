#!/bin/bash
# Start both backend and frontend

set -e

echo "=== Knowledge Graph App ==="

# Check for API key
if [ -z "$ANTHROPIC_API_KEY" ] && [ ! -f backend/.env ]; then
  echo "ERROR: Set ANTHROPIC_API_KEY or create backend/.env with ANTHROPIC_API_KEY=..."
  exit 1
fi

# Backend
echo "[1/2] Starting backend..."
cd backend
if [ ! -d .venv ]; then
  python3 -m venv .venv
  .venv/bin/pip install -q -r requirements.txt
fi
.venv/bin/uvicorn main:app --port 8000 --reload &
BACKEND_PID=$!
cd ..

# Frontend
echo "[2/2] Starting frontend..."
cd frontend
if [ ! -d node_modules ]; then
  npm install
fi
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "  Backend:  http://localhost:8000"
echo "  Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop."

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
