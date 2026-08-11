#!/bin/bash

echo "Stopping all services..."

kill $(cat /Users/sunil/Documents/project/finalsem/videoIOauthServer/src/oauth.pid)
kill $(cat /Users/sunil/Documents/project/finalsem/videoIOlicenseServer/src/license.pid)
kill $(cat /Users/sunil/Documents/project/finalsem/videouiServer/ui.pid)
kill $(cat /Users/sunil/Documents/project/finalsem/webrtcServer/src/webrtc.pid)
kill $(cat /Users/sunil/Documents/project/finalsem/acia-emotional-ai/ai.pid)

echo "All services stopped."