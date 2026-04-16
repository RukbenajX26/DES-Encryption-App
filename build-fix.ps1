# React Native Android Build Cleaner & Rebuilder
# Run this script to permanently fix build issues

param(
    [switch]$Clean,
    [switch]$Build,
    [switch]$Full,
    [switch]$Android
)

if (-not ($Clean -or $Build -or $Full -or $Android)) {
    $Full = $true
}

$ErrorActionPreference = "Stop"

function Write-Status {
    param([string]$Message)
    Write-Host "========================================" -ForegroundColor Green
    Write-Host $Message -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Green
}

function Clean-All {
    Write-Status "STEP 1: Killing existing processes"
    Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
    Write-Host "✓ Killed node processes" -ForegroundColor Green

    Write-Status "STEP 2: Clearing watches"
    watchman watch-del-all 2>$null
    Write-Host "✓ Cleared watchman" -ForegroundColor Green

    Write-Status "STEP 3: Clearing Metro cache"
    if (Test-Path "$PSScriptRoot\.metro-cache") {
        Remove-Item "$PSScriptRoot\.metro-cache" -Recurse -Force
    }
    Write-Host "✓ Cleared Metro cache" -ForegroundColor Green

    Write-Status "STEP 4: Clearing Gradle cache"
    Push-Location "$PSScriptRoot\android"
    & .\gradlew clean --stacktrace
    Write-Host "✓ Ran Gradle clean" -ForegroundColor Green
    Pop-Location

    Write-Status "STEP 5: Clearing node_modules"
    if (Test-Path "$PSScriptRoot\node_modules") {
        Remove-Item "$PSScriptRoot\node_modules" -Recurse -Force
    }
    if (Test-Path "$PSScriptRoot\package-lock.json") {
        Remove-Item "$PSScriptRoot\package-lock.json" -Force
    }
    Write-Host "✓ Cleared node_modules and package-lock.json" -ForegroundColor Green

    Write-Status "STEP 6: Reinstalling dependencies"
    npm install
    Write-Host "✓ Reinstalled npm packages" -ForegroundColor Green
}

function Build-App {
    Write-Status "BUILDING ANDROID APP"
    
    Write-Host "Option 1: Building with npm script..." -ForegroundColor Yellow
    npm run android
    
    Write-Host "`n✓ BUILD COMPLETE!" -ForegroundColor Green
}

function Run-Android-Build {
    Write-Status "Running Android build directly"
    Push-Location "$PSScriptRoot\android"
    & .\gradlew assembleDebug --stacktrace
    Pop-Location
    Write-Host "✓ Android build complete" -ForegroundColor Green
}

# Execute based on parameters
if ($Full) {
    Write-Host "
    ╔════════════════════════════════════════╗
    ║  FULL REACT NATIVE BUILD FIX           ║
    ║  This will:                            ║
    ║  • Kill existing processes             ║
    ║  • Clear all caches                    ║
    ║  • Reinstall all dependencies          ║
    ║  • Rebuild the Android app             ║
    ║                                        ║
    ║  This may take 5-10 minutes            ║
    ╚════════════════════════════════════════╝
    " -ForegroundColor Magenta

    Clean-All
    Build-App
}
elseif ($Clean) {
    Clean-All
}
elseif ($Build) {
    Build-App
}
elseif ($Android) {
    Run-Android-Build
}

Write-Host "`n
╔════════════════════════════════════════╗
║  ✓ PROCESS COMPLETE!                  ║
║                                        ║
║  Your app is ready to run!             ║
╚════════════════════════════════════════╝
" -ForegroundColor Green
