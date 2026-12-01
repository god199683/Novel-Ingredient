$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
Start-Process powershell -ArgumentList '-NoExit', '-Command', "Set-Location -LiteralPath '$PSScriptRoot'; npm run dev -- --host 127.0.0.1"
Start-Sleep -Seconds 2
Start-Process 'http://localhost:5173'
