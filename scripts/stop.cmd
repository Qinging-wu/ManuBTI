@echo off
REM Cross-platform ManuBTI static server stopper (Windows / cmd).
REM Usage:    scripts\stop.cmd [PORT]
REM If PORT is omitted, walks through any cached port markers under %TEMP%\manubti-*.log
REM (those produced by start.cmd) and kills the listener process on each port.

setlocal

if "%~1"=="" (
  REM Without a port, list known log files and stop each listener
  for %%F in ("%TEMP%\manubti-*.log") do (
    call :stop_from_log "%%~nF"
  )
) else (
  call :stop_port %~1
)

endlocal
exit /b 0

:stop_port
set "PORT=%~1"
for /f "delims=" %%P in ('powershell -NoProfile -Command "(Get-NetTCPConnection -LocalPort %PORT% -State Listen -ErrorAction SilentlyContinue).OwningProcess | Sort-Object -Unique"') do (
  taskkill /F /PID %%P >nul 2>&1 && echo [manubti] Killed PID %%P on port %PORT% 1>&2
)
exit /b

:stop_from_log
set "BASE=%~1"
REM manubti-8765.log -> 8765
for /f "tokens=2 delims=-" %%P in ("%BASE%") do set "PORT_FROM_LOG=%%P"
for /f "tokens=1 delims=." %%P in ("%PORT_FROM_LOG%") do set "PORT_FROM_LOG=%%P"
call :stop_port %PORT_FROM_LOG%
exit /b
