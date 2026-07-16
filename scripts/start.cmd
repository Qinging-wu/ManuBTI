@echo off
REM Windows compatibility entry point. PowerShell owns the process and HTTP logic.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start.ps1" %*
exit /b %errorlevel%
