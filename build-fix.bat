@echo off
REM React Native Android Build Fix Script
REM Run this from project root directory

setlocal enabledelayedexpansion

echo.
echo ╔════════════════════════════════════════╗
echo ║  REACT NATIVE ANDROID BUILD FIX        ║
echo ║  This will clean and rebuild the app   ║
echo ╚════════════════════════════════════════╝
echo.

REM Step 1: Kill node processes
echo [1/6] Killing node processes...
taskkill /IM node.exe /F 2>nul
echo ✓ Done

REM Step 2: Clear watchman
echo [2/6] Clearing watchman...
watchman watch-del-all 2>nul
echo ✓ Done

REM Step 3: Clear Metro cache
echo [3/6] Clearing Metro cache...
if exist .metro-cache (
    rmdir /s /q .metro-cache
)
echo ✓ Done

REM Step 4: Gradle clean
echo [4/6] Running Gradle clean...
cd android
call gradlew clean --stacktrace
cd ..
echo ✓ Done

REM Step 5: Delete node_modules
echo [5/6] Clearing node_modules...
if exist node_modules (
    rmdir /s /q node_modules
)
if exist package-lock.json (
    del package-lock.json
)
echo ✓ Done

REM Step 6: Reinstall dependencies
echo [6/6] Reinstalling npm packages...
call npm install
echo ✓ Done

echo.
echo ╔════════════════════════════════════════╗
echo ║  ✓ CLEANUP COMPLETE!                  ║
echo ║                                        ║
echo ║  Next steps:                           ║
echo ║  1. Run: npm start                     ║
echo ║  2. In another terminal: npm run android
echo ║                                        ║
echo ║  OR run this for full rebuild:         ║
echo ║  npm run android                       ║
echo ╚════════════════════════════════════════╝
echo.

pause
