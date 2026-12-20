@echo off
chcp 65001 >nul
setlocal

rem ===== Environment configuration =====
if not defined JAVA_HOME set "JAVA_HOME=D:\WebAppDev\jdk-21"
if not exist "%JAVA_HOME%\bin\java.exe" if exist "C:\Java\Java21\bin\java.exe" set "JAVA_HOME=C:\Java\Java21"
if not defined CATALINA_HOME set "CATALINA_HOME=D:\WebAppDev\apache-tomcat-10.1.61"
set "CATALINA_BASE=%CATALINA_HOME%"
if not defined HTTP_PORT set "HTTP_PORT=8080"
if not defined STOP_PORT set "STOP_PORT=8005"
set "PATH=%JAVA_HOME%\bin;%PATH%"

if not exist "%JAVA_HOME%\bin\java.exe" (
    echo ERROR: JAVA_HOME is incorrect.
    goto fail
)
if not exist "%CATALINA_HOME%\bin\shutdown.bat" (
    echo ERROR: Tomcat shutdown.bat not found.
    goto fail
)
where powershell.exe >nul 2>&1
if errorlevel 1 goto fail

rem Exit codes: 0=occupied, 1=free, 2=check failed
call :check_ports
if errorlevel 2 goto fail
if errorlevel 1 goto success

rem Do not send shutdown if the shutdown port is not listening.
powershell -NoProfile -Command "try{$p=Get-NetTCPConnection -State Listen -ErrorAction Stop | Where-Object {$_.LocalPort -eq [int]$env:STOP_PORT}; if($p){exit 0}else{exit 1}}catch{exit 2}"
if errorlevel 1 (
    echo ERROR: Shutdown port unavailable. Check port ownership.
    goto fail
)

echo Stopping Tomcat...
call "%CATALINA_HOME%\bin\shutdown.bat"
if errorlevel 1 goto fail

for /L %%i in (1,1,30) do (
    call :check_ports
    if errorlevel 2 goto fail
    if errorlevel 1 goto success
    timeout /t 1 /nobreak >nul
)
echo ERROR: Tomcat ports are still in use.
goto fail

:success
echo Tomcat ports are available.
if /I not "%~1"=="/quiet" pause
exit /b 0

:fail
echo Stop or port check failed. Check Tomcat and port ownership.
if /I not "%~1"=="/quiet" pause
exit /b 1

:check_ports
powershell -NoProfile -Command "try{$p=Get-NetTCPConnection -State Listen -ErrorAction Stop | Where-Object {$_.LocalPort -eq [int]$env:HTTP_PORT -or $_.LocalPort -eq [int]$env:STOP_PORT}; if($p){exit 0}else{exit 1}}catch{exit 2}"
exit /b %errorlevel%
