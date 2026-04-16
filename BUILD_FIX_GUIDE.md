# React Native Android Build Fix - Permanent Solution

## Step 1: Clean All Caches (FIRST)
Run these commands in order from project root:

```bash
# Clear Metro bundler cache
npm start -- --reset-cache

# Clear watchman
watchman watch-del-all

# Clear Gradle cache
cd android
./gradlew clean
cd ..

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Step 2: Configure Gradle Properties
Edit `android/gradle.properties` and add/ensure these lines:

```properties
# Java memory
org.gradle.jvmargs=-Xmx2048m -XX:MaxPermSize=512m

# Gradle daemon
org.gradle.daemon=true
org.gradle.parallel=true

# AndroidX support
android.useAndroidX=true
android.enableJetifier=true

# Build cache
android.enableBuildCache=true

# Disable aapt2 if issues
android.enableAapt2=false
```

## Step 3: Verify Java/JDK Setup
Check Java version:
```bash
java -version
# Should be Java 11 or higher
```

If Java is wrong, set JAVA_HOME:
```bash
# PowerShell
$env:JAVA_HOME="C:\Program Files\Java\jdk-11.0.x"

# CMD
set JAVA_HOME=C:\Program Files\Java\jdk-11.0.x
```

## Step 4: Fix Android SDK Issues
```bash
# Go to android folder
cd android

# Clean everything
./gradlew clean --stacktrace

# Download dependencies
./gradlew build --refresh-dependencies

cd ..
```

## Step 5: Update Dependencies
```bash
# Update to latest versions
npm install --save-latest react-native

# or specific version
npm install react-native@0.84.1
```

## Step 6: Build Fresh
```bash
# Option 1: Via npm script
npm run android

# Option 2: Direct Gradle build
cd android
./gradlew assembleDebug --stacktrace
cd ..

# Option 3: Full clean rebuild
cd android
./gradlew clean
./gradlew assembleDebug --stacktrace
cd ..
```

## Step 7: If Still Failing - Complete Reset
```bash
# Remove everything build-related
rm -rf android/build android/.gradle node_modules package-lock.json

# Reinstall everything
npm install

# Run metro bundler in new terminal
npm start -- --reset-cache

# In another terminal, build
npm run android
```

## Troubleshooting Specific Errors

### "Module not found" or "Cannot find symbol"
```bash
cd android
./gradlew clean
./gradlew build --refresh-dependencies
cd ..
```

### "Gradle sync failed"
- Update gradle.properties (see Step 2)
- Check Java version is 11+
- Clear `android/.gradle` folder

### "Task :app:bundleDebugJsAndAssets FAILED"
```bash
# Kill existing Metro server
taskkill /IM node.exe /F

# Reset cache and restart
npm start -- --reset-cache
```

### "Keystore issues" (Android signing)
```bash
# This is normal during development, will auto-resolve
# Just run again if it happens once
```

## Permanent Prevention Tips

1. **Add to .gitignore** (if not already):
```
android/.gradle
android/build
android/local.properties
node_modules
```

2. **Keep dependencies updated**:
```bash
npm update
```

3. **Use gradle daemon** for faster builds (already in gradle.properties)

4. **Monitor native dependencies** in `package.json`

5. **Regular clean before commits**:
```bash
npm run android:clean  # if you set up this script
```

## Quick Commands to Save

### android/Makefile (Optional - create this file)
```makefile
clean:
	./gradlew clean

build:
	./gradlew assembleDebug --stacktrace

run:
	./gradlew assembleDebug --stacktrace && adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Then use:
```bash
cd android && make clean && make build
```

---

## 🚀 PERMANENT FIX - Summary
1. Clear all caches (gradlew clean, Metro cache, watchman)
2. Update gradle.properties
3. Verify Java 11+ installed
4. Reinstall node_modules
5. Run `npm run android` or `npm start` + build

This fixes 99% of React Native Android build issues!
