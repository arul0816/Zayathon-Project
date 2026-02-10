#!/bin/bash

# Career Guidance Platform - Startup Script
# For Linux and macOS

echo ""
echo "========================================"
echo "  Career Guidance AI Platform"
echo "  Startup Script"
echo "========================================"
echo ""

# Check if we're in the right directory
if [ ! -f "Round3/server/server.js" ]; then
    echo "Error: Please run this script from the Zayathon directory"
    echo "Expected structure: Zayathon/Round3/server/server.js"
    exit 1
fi

echo "Starting Server..."
echo ""

# Start the server in the background
(cd Round3/server && npm list uuid > /dev/null 2>&1 || npm install && node server.js) &
SERVER_PID=$!

sleep 3

echo "Starting Client..."
echo ""

# Start the client in the background
(cd Round3/client && npm install --legacy-peer-deps && npm run dev) &
CLIENT_PID=$!

echo ""
echo "========================================"
echo "Services Starting:"
echo "- Server: http://localhost:5000"
echo "- Client: http://localhost:5173"
echo "========================================"
echo ""
echo "Process IDs:"
echo "- Server: $SERVER_PID"
echo "- Client: $CLIENT_PID"
echo ""

# Optional: Start Deep Research AI service
echo ""
read -p "Start Deep Research AI service? (y/n): " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "Starting Deep Research AI..."
    (cd Deep-Research-Agentic-Ai && python api_server.py) &
    AI_PID=$!
    echo "Deep Research AI: http://localhost:8000 (PID: $AI_PID)"
fi

echo ""
echo "All services started successfully!"
echo "Application will be ready in 30-60 seconds..."
echo ""
echo "To stop all services, run:"
echo "  kill $SERVER_PID $CLIENT_PID"
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "  kill $AI_PID"
fi
echo ""

# Wait for interrupt
trap "kill $SERVER_PID $CLIENT_PID ${AI_PID:-}" EXIT
wait
