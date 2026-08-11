# Windows Run Guide (Minimal)

## Install

- Node.js 12 (LTS)
- Python (3.11+)
- MongoDB (local, default port `27017`)
- Redis (local, default port `6379`)

## Install dependencies (run once)

Open **PowerShell** in the repo root.

```powershell
cd videoIOauthServer
npm install

cd ..\videoIOlicenseServer
npm install

cd ..\webrtcServer
npm install

cd ..\videouiServer
npm install

cd ..\acia-emotional-ai
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## Start the application

Start MongoDB + Redis first.

Then run these in **5 separate terminals**:

Terminal 1:

```powershell
cd videoIOauthServer\src
node server.js
```

Terminal 2:

```powershell
cd videoIOlicenseServer\src
node server.js
```

Terminal 3 (UI):

```powershell
cd videouiServer
node index.js
```

Terminal 4 (WebRTC):

```powershell
cd webrtcServer\src
node server.js
```

Terminal 5 (Emotional AI):

```powershell
cd acia-emotional-ai
.\venv\Scripts\Activate.ps1
python app.py
```

## Use

1. Open UI:

`http://localhost:4200`

2. After the call, fetch the plot (example profileId):

`http://localhost:3034/api/v2/webrtc/emotional-ai/plot/6a13f0f95b37f956e405cbb1`
'http://localhost:5055/api/v1/trainvaltest/report/6a0436b45de3044a844d0a69?epochs=40&lr=0.5&seed=42'
nvm use 12
pyenv local 3.11.4