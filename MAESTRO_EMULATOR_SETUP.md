# Maestro E2E Testing - Emulator Setup Guide

This guide helps you set up Android emulator and iOS simulator to run Maestro e2e tests for the Simple Todo App.

## Prerequisites

- Maestro CLI installed ([Installation Guide](https://maestro.dev/docs/getting-started/installing-maestro))
- Android emulator or iOS simulator available
- 10+ GB free disk space (for emulator/simulator)
- Stable internet connection

---

## Android Emulator Setup

### Step 1: Install Android Emulator

**macOS:**
```bash
# Using Homebrew
brew install --cask android-studio

# Or download from: https://developer.android.com/studio
```

**Linux:**
```bash
# Install Android SDK tools
sudo apt-get install android-studio

# Or download from: https://developer.android.com/studio
```

**Windows:**
- Download from: https://developer.android.com/studio
- Follow the installer instructions

### Step 2: Create a Virtual Device

```bash
# Open Android Studio
android-studio

# In Android Studio:
# 1. Click "Tools" → "Device Manager"
# 2. Click "Create Device"
# 3. Select a Pixel device (e.g., Pixel 4)
# 4. Choose API level 34+ (Recommended: Android 14/API 34)
# 5. Click "Next" → "Finish"
```

Or use the command line:

```bash
# List available devices
emulator -list-avds

# Create a device (if not already created)
sdkmanager "system-images;android-34;google_apis;x86_64"
avdmanager create avd -n Pixel_5_API_34 -k "system-images;android-34;google_apis;x86_64"
```

### Step 3: Start the Android Emulator

```bash
# List your devices
emulator -list-avds

# Start the emulator (replace with your device name)
emulator -avd Pixel_5_API_34

# Or through Android Studio
# Device Manager → Click play button on your device
```

**Wait for the emulator to fully boot** (this may take 2-5 minutes)

### Step 4: Verify Emulator is Ready

```bash
# Check connected devices
adb devices

# Expected output:
# List of attached devices
# emulator-5554          device
```

### Step 5: Start the App on Android Emulator

```bash
cd /home/danielkiesshau/documents/projects/youtube/yt-138/simple-todo-app

# This will start Expo and connect to the emulator
npm run android
```

### Step 6: Run Maestro Tests on Android

```bash
# Run all tests
npm run e2e

# Or target the specific emulator
maestro test -d emulator-5554 e2e/maestro.yaml
```

---

## iOS Simulator Setup (macOS Only)

### Step 1: Install Xcode

```bash
# From Mac App Store (recommended)
# Or install Xcode Command Line Tools
xcode-select --install
```

### Step 2: Install iOS Simulator

```bash
# Verify Xcode installation
xcode-select -p
# Output: /Applications/Xcode.app/Contents/Developer

# Install additional iOS SDKs (if needed)
xcode-select --reset
```

### Step 3: List Available Simulators

```bash
# List all simulators
xcrun simctl list devices

# Example output:
# iPhone 15 (DEVICE_ID) (Booted)
# iPhone 14 Pro (DEVICE_ID) (Shutdown)
```

### Step 4: Start an iOS Simulator

```bash
# Open default simulator
open /Applications/Simulator.app

# Or start a specific device
xcrun simctl boot "iPhone 15"
```

### Step 5: Start the App on iOS Simulator

```bash
cd /home/danielkiesshau/documents/projects/youtube/yt-138/simple-todo-app

# This will start Expo and connect to the simulator
npm run ios
```

### Step 6: Run Maestro Tests on iOS

```bash
# Run all tests (automatically detects iOS simulator)
npm run e2e

# Or target a specific simulator
maestro test -d "iPhone 15" e2e/maestro.yaml
```

---

## Running Tests with Maestro

### Run All Tests

```bash
# Auto-detects connected devices
npm run e2e
```

### Run Tests on Specific Device

```bash
# Android emulator
maestro test -d emulator-5554 e2e/maestro.yaml

# iOS simulator
maestro test -d "iPhone 15" e2e/maestro.yaml

# Physical device
maestro test -d "device-serial-number" e2e/maestro.yaml
```

### Run Individual Test Flows

```bash
./e2e/run.sh view-initial-list
./e2e/run.sh toggle-completion
./e2e/run.sh delete-todo
./e2e/run.sh add-new-todo
./e2e/run.sh complete-workflow
```

### Debug Mode

```bash
# Verbose output with detailed logging
maestro test --debug e2e/maestro.yaml

# With screenshot on failure
maestro test --debug --take-screenshots on-failure e2e/maestro.yaml
```

---

## Checking Device Status

```bash
# Check connected devices
maestro devices

# Expected output:
# emulator-5554  (Android)
# iPhone 15      (iOS Simulator)
# your-device    (Physical Device)
```

---

## Troubleshooting

### Emulator Won't Start

**Problem:** Emulator shows black screen or takes too long to boot

**Solution:**
```bash
# Cold boot (sometimes helps)
emulator -avd Pixel_5_API_34 -no-snapshot-load

# Or with more memory allocated
emulator -avd Pixel_5_API_34 -memory 4096

# Check if VM acceleration is enabled
emulator -accel-check
```

### Maestro Can't Find Device

**Problem:** `maestro test` fails with "No devices found"

**Solution:**
```bash
# Verify emulator is running
maestro devices

# Restart adb server (Android)
adb kill-server
adb start-server

# Restart Simulator (iOS)
xcrun simctl erase all
xcrun simctl boot "iPhone 15"
```

### App Won't Load on Emulator

**Problem:** App shows blank screen or doesn't launch

**Solution:**
```bash
# 1. Ensure npm packages are installed
npm install

# 2. Clear cache and restart
npm run reset-project
npm install
npm run android  # or npm run ios

# 3. Check emulator has network access
# In emulator: Settings → Network → Check connection
```

### Tests Timeout

**Problem:** Maestro tests hang or timeout

**Solution:**
```bash
# 1. Increase app startup time in .github/workflows/maestro-e2e.yml
# Change: sleep 30 → sleep 60

# 2. Add explicit waits in test flows
# Edit: e2e/flows/your-test.yaml
# Add: - wait: { ms: 1000 }

# 3. Run with more verbose output
maestro test --debug e2e/maestro.yaml
```

### Simulator Permission Issues (iOS)

**Problem:** "Permission denied" or "Unable to launch"

**Solution:**
```bash
# Reset simulator
xcrun simctl erase all

# Restart from scratch
xcrun simctl boot "iPhone 15"

# May need to accept privacy prompts on first run
```

---

## Performance Tips

### Android Emulator
- **Allocate more RAM**: 4GB+ recommended (check in emulator config)
- **Enable VM acceleration**: Check with `emulator -accel-check`
- **Use x86_64 or ARM64 images**: Faster than x86
- **Disable animations**: Settings → Developer Options → Animation scale: 0

### iOS Simulator
- **Use latest Xcode**: Better performance and stability
- **Close other apps**: Free up system resources
- **Use SSD storage**: Much faster than HDD
- **Reduce window size**: Makes simulator more responsive

---

## Environment Variables

```bash
# Add Maestro to PATH (if not already)
export PATH="$HOME/.maestro/bin:$PATH"

# Maestro configuration
export MAESTRO_TIMEOUT=60000  # Timeout in milliseconds

# Android SDK (if needed)
export ANDROID_SDK_ROOT="$HOME/Android/Sdk"
export PATH="$PATH:$ANDROID_SDK_ROOT/tools:$ANDROID_SDK_ROOT/platform-tools"
```

---

## Continuous Integration (CI)

Tests run automatically in GitHub Actions on:
- **Push** to `main` or `develop` branches
- **Pull requests** targeting `main` or `develop` branches

View results:
1. Go to your GitHub repository
2. Click "Actions" tab
3. Click "Maestro E2E Tests" workflow
4. View the latest run details

---

## References

- [Maestro Documentation](https://maestro.dev/docs)
- [Android Emulator Guide](https://developer.android.com/studio/run/emulator)
- [iOS Simulator Guide](https://developer.apple.com/documentation/xcode/running-your-app-in-the-simulator-or-on-a-device)
- [Expo Documentation](https://docs.expo.dev)
- [SimpleTodoApp Testing Guide](./TESTING_GUIDE.md)

---

## Quick Reference

| Task | Command |
|------|---------|
| List emulators | `emulator -list-avds` |
| Start emulator | `emulator -avd device-name` |
| Check devices | `maestro devices` |
| Run all tests | `npm run e2e` |
| Run one test | `./e2e/run.sh view-initial-list` |
| Debug mode | `npm run e2e:debug` |
| Restart adb | `adb kill-server && adb start-server` |

---

**Happy testing! 🎉**
