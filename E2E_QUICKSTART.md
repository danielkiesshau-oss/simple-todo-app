# Maestro E2E Tests - Quick Start Guide

Welcome! This guide will help you get started with Maestro E2E tests for the Simple Todo App.

## 📋 Prerequisites

- **Maestro CLI** installed ([Installation Guide](https://maestro.mobile/guides/getting-started))
- **Node.js** 14+ and npm installed
- **Android Emulator**, **iOS Simulator**, or **Physical Device**

## 🚀 Quick Start (3 steps)

### Step 1: Install Maestro
```bash
# macOS / Linux
curl -Ls "https://get.maestro.mobile/install.sh" | bash

# Windows (WSL)
# Download and run the installer from https://maestro.mobile/guides/getting-started
```

### Step 2: Start the App
```bash
cd /home/danielkiesshau/documents/projects/youtube/yt-138/simple-todo-app

# Option A: Android Emulator
npm run android

# Option B: iOS Simulator (macOS only)
npm run ios

# Option C: Web Browser
npm run web
```

### Step 3: Run E2E Tests
```bash
# Run all tests
npm run e2e

# Or use the helper script
./e2e/run.sh all

# Or run individual tests
./e2e/run.sh view-initial-list
./e2e/run.sh toggle-completion
./e2e/run.sh delete-todo
./e2e/run.sh add-new-todo
./e2e/run.sh complete-workflow
```

## 📦 What's Included

| File | Purpose |
|------|---------|
| `e2e/maestro.yaml` | Main test suite configuration |
| `e2e/flows/*.yaml` | Individual test flows |
| `e2e/run.sh` | Helper script for running tests |
| `e2e/README.md` | Detailed documentation |
| `.github/workflows/maestro-e2e.yml` | CI/CD workflow |

## 🧪 Test Flows

### 1. View Initial List (`view-initial-list`)
Verifies all 6 initial todos are visible

### 2. Toggle Completion (`toggle-completion`)
Tests marking todos complete/incomplete with visual feedback

### 3. Delete Todo (`delete-todo`)
Tests deleting the "External SSD/Monitor" item

### 4. Add New Todo (`add-new-todo`)
Tests adding a new task via text input

### 5. Complete Workflow (`complete-workflow`)
Full end-to-end user flow combining multiple operations

## 🛠️ Available Commands

```bash
# Check Maestro installation
npm run e2e:check

# List all available flows
npm run e2e:list

# Run all tests
npm run e2e

# Run with debug output
npm run e2e:debug

# Or directly use the script
./e2e/run.sh [command]
```

## 🐛 Troubleshooting

### Maestro command not found
```bash
# Make sure Maestro is in your PATH
export PATH="$HOME/.maestro/bin:$PATH"
```

### Tests failing on physical device
```bash
# Specify the device ID
maestro test -d <device-id> e2e/maestro.yaml
```

### App takes too long to load
- Increase the `sleep` time in CI/CD workflow
- Add explicit waits in test flows using `tapOn` with `retries`

### Coordinate-based taps not working
- Different devices have different screen sizes
- Adjust coordinates in test flows for your device
- Use text-based selectors when possible

## 📖 Documentation

- **Full E2E Docs**: [e2e/README.md](e2e/README.md)
- **Maestro Docs**: [maestro.mobile/guides](https://maestro.mobile/guides)
- **Testing Guide**: [TESTING_GUIDE.md](TESTING_GUIDE.md)

## ✅ CI/CD Integration

Tests run automatically on:
- **Push** to `main` or `develop` branches
- **Pull requests** targeting `main` or `develop` branches

View results in GitHub Actions: Settings → Actions → Maestro E2E Tests

## 💡 Tips

1. **Run tests in sequence**: Each test modifies app state, so run them in order
2. **Use retries**: Tests use `retries: 3` for reliability
3. **Check screen size**: Coordinate-based taps may need adjustment for different devices
4. **Monitor logs**: Use `--debug` flag for detailed test output
5. **Keep flows focused**: Each flow tests one main scenario

## 🆘 Need Help?

- Check [e2e/README.md](e2e/README.md) for detailed documentation
- Review Maestro documentation at https://maestro.mobile
- Check GitHub Issues in the repository

---

**Happy testing! 🎉**
