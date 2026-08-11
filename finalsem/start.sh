#!/bin/bash

echo "Starting all services..."

# OAuth Server
cd /Users/sunil/Documents/project/finalsem/videoIOauthServer/src
node server.js &
echo $! > oauth.pid

# License Server
cd /Users/sunil/Documents/project/finalsem/videoIOlicenseServer/src
node server.js &
echo $! > license.pid

# UI Server
cd /Users/sunil/Documents/project/finalsem/videouiServer
node index.js &
echo $! > ui.pid

# WebRTC Server
cd /Users/sunil/Documents/project/finalsem/webrtcServer/src
node server.js &
echo $! > webrtc.pid

# Emotional AI Python Server
cd "/Users/sunil/Documents/project/finalsem/acia-emotional-ai"
source venv/bin/activate
python app.py &
echo $! > ai.pid

echo "All services started."