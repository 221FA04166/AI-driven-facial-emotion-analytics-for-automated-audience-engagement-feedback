# run_app.ps1 - One-click launcher for Windows
#
# Usage (from PowerShell):
#   .\run_app.ps1
#
# If you get "script cannot be run" error, run once:
#   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
#
# Prerequisites (must be installed and running before this script):
#   - Node.js 12 LTS
#   - Python 3.9
#   - MongoDB  (default port 27017)
#   - Redis    (default port 6379)

$ROOT = $PSScriptRoot
$aiDir = Join-Path $ROOT "acia-emotional-ai"
$venvPy = Join-Path $aiDir "venv\Scripts\python.exe"

# ── helpers ────────────────────────────────────────────────────────────────────

function Install-NodeDeps($dir) {
    $nm = Join-Path $ROOT "$dir\node_modules"
    if (-not (Test-Path $nm)) {
        Write-Host "  npm install: $dir ..." -ForegroundColor Yellow
        Push-Location (Join-Path $ROOT $dir)
        npm install --silent
        Pop-Location
    } else {
        Write-Host "  OK (already installed): $dir" -ForegroundColor DarkGray
    }
}

function Setup-PythonVenv {
    if (-not (Test-Path $venvPy)) {
        Write-Host "  Creating Python venv..." -ForegroundColor Yellow
        python -m venv "$aiDir\venv"
        Write-Host "  Upgrading pip..." -ForegroundColor Yellow
        & $venvPy -m pip install --upgrade pip setuptools wheel -q
        Write-Host "  Installing Python requirements..." -ForegroundColor Yellow
        & $venvPy -m pip install -r "$aiDir\requirements.txt"
    } else {
        Write-Host "  OK (already installed): Python venv" -ForegroundColor DarkGray
    }
}

function Start-Service($title, $dir, $cmd) {
    $full = Join-Path $ROOT $dir
    $arg  = "/k title [$title] && cd /d `"$full`" && $cmd"
    return (Start-Process "cmd.exe" -ArgumentList $arg -PassThru)
}

# ── banner ─────────────────────────────────────────────────────────────────────

Write-Host ""
Write-Host "  ===========================================" -ForegroundColor Cyan
Write-Host "   Classroom Engagement App  -  Windows      " -ForegroundColor Cyan
Write-Host "  ===========================================" -ForegroundColor Cyan
Write-Host ""

# ── step 1: install dependencies (only on first run) ───────────────────────────

Write-Host "[1/2] Checking dependencies..." -ForegroundColor White
Install-NodeDeps "videoIOauthServer"
Install-NodeDeps "videoIOlicenseServer"
Install-NodeDeps "webrtcServer"
Install-NodeDeps "videouiServer"
Setup-PythonVenv

# ── step 2: start all services ─────────────────────────────────────────────────

Write-Host ""
Write-Host "[2/2] Starting services..." -ForegroundColor White

$procs = @()
$procs += Start-Service "OAuth"   "videoIOauthServer\src"   "node server.js"
$procs += Start-Service "License" "videoIOlicenseServer\src" "node server.js"
$procs += Start-Service "UI"      "videouiServer"            "node index.js"
$procs += Start-Service "WebRTC"  "webrtcServer\src"         "node server.js"

# Python service uses venv python directly
$aiArg = "/k title [AI Flask] && cd /d `"$aiDir`" && venv\Scripts\python.exe app.py"
$procs += (Start-Process "cmd.exe" -ArgumentList $aiArg -PassThru)

# give services a moment to start
Start-Sleep -Seconds 3

# open browser automatically
Start-Process "http://localhost:4200"

Write-Host ""
Write-Host "  ==========================================" -ForegroundColor Green
Write-Host "   App is running!                          " -ForegroundColor Green
Write-Host "   Browser: http://localhost:4200           " -ForegroundColor Green
Write-Host "  ==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Press Enter to STOP the application...    " -ForegroundColor Yellow
$null = Read-Host

# ── stop all services ──────────────────────────────────────────────────────────

Write-Host ""
Write-Host "  Stopping all services..." -ForegroundColor Red

foreach ($p in $procs) {
    if ($p -and -not $p.HasExited) {
        # /T kills the full process tree (child node/python processes included)
        taskkill /T /F /PID $p.Id 2>$null | Out-Null
    }
}

Write-Host "  Done. All services stopped." -ForegroundColor Green
Write-Host ""
