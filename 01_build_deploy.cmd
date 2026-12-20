@echo off
chcp 65001 >nul
setlocal

rem ===== Environment configuration =====
if not defined JAVA_HOME set "JAVA_HOME=D:\WebAppDev\jdk-21"
if not exist "%JAVA_HOME%\bin\java.exe" if exist "C:\Java\Java21\bin\java.exe" set "JAVA_HOME=C:\Java\Java21"
if not defined MAVEN_HOME set "MAVEN_HOME=D:\WebAppDev\apache-maven-3.9.16"
if not defined CATALINA_HOME set "CATALINA_HOME=D:\WebAppDev\apache-tomcat-10.1.61"
set "CATALINA_BASE=%CATALINA_HOME%"
set "PATH=%JAVA_HOME%\bin;%PATH%"
set "APP=earth-online"
set "HTTP_PORT=8080"
set "STOP_PORT=8005"
set "URL=http://localhost:%HTTP_PORT%/%APP%/"

cd /d "%~dp0"
if errorlevel 1 goto fail

echo [1/7] Checking environment...
if not exist "%JAVA_HOME%\bin\java.exe" (
    echo ERROR: JAVA_HOME is incorrect.
    goto fail
)
if not exist "%CATALINA_HOME%\bin\startup.bat" (
    echo ERROR: Tomcat startup.bat not found.
    goto fail
)
if not exist "%CATALINA_HOME%\bin\shutdown.bat" (
    echo ERROR: Tomcat shutdown.bat not found.
    goto fail
)
if not exist "%CATALINA_HOME%\webapps\" (
    echo ERROR: Tomcat webapps not found.
    goto fail
)
if not exist "pom.xml" (
    echo ERROR: pom.xml not found.
    goto fail
)
if not exist "02_stop.cmd" (
    echo ERROR: 02_stop.cmd not found.
    goto fail
)
where powershell.exe >nul 2>&1
if errorlevel 1 goto fail
set "MVN=%MAVEN_HOME%\bin\mvn.cmd"
if not exist "%MVN%" set "MVN=mvn.cmd"
call "%MVN%" -v
if errorlevel 1 goto fail

echo [2/7] Stopping Tomcat...
call "%~dp002_stop.cmd" /quiet
if errorlevel 1 goto fail

echo [3/7] Building project...
call "%MVN%" clean package
if errorlevel 1 goto fail

echo [4/7] Checking WAR file...
if not exist "target\%APP%.war" (
    echo ERROR: WAR not found. Check finalName in pom.xml.
    goto fail
)

echo [5/7] Deploying WAR...
if exist "%CATALINA_HOME%\webapps\%APP%" rmdir /S /Q "%CATALINA_HOME%\webapps\%APP%"
copy /Y "target\%APP%.war" "%CATALINA_HOME%\webapps\%APP%.war"
if errorlevel 1 goto fail

echo [6/7] Starting Tomcat...
call "%CATALINA_HOME%\bin\startup.bat"
if errorlevel 1 goto fail

echo [7/7] Checking web application...
powershell -NoProfile -Command "$u=$env:URL; for($i=0;$i -lt 60;$i++){try{$r=Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -eq 200){exit 0}}catch{}; Start-Sleep -Seconds 1}; exit 1"
if errorlevel 1 (
    echo ERROR: Page is not accessible. Check Tomcat console.
    echo URL: %URL%
    goto fail
)
start "" "%URL%"
echo Build and deployment completed.
echo URL: %URL%
pause
exit /b 0

:fail
echo Operation failed. Check configuration and messages above.
pause
exit /b 1
