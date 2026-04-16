# Copilot Instructions for Simple Todo App

## Quick Commands

### Development
- `npm start` - Start Expo dev server (metro bundler)
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator (macOS only)
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint to check for issues

### Dependencies
- `npm install` - Install all dependencies
- `npm run reset-project` - Reset to blank slate (moves starter code to `app-example/`)

## Architecture

### Core Tech Stack
- **Framework**: Expo ~54.0.33 with Expo Router ~6.0.23 (file-based routing)
- **Runtime**: React Native 0.81.5 with React 19.1.0
- **Language**: TypeScript 5.9.2 setup (though SimpleTodoApp.js uses JavaScript)
- **Linting**: ESLint 9.25.0 with expo config

### Project Structure
```
app/
  ├── _layout.tsx              # Root layout (renders SimpleTodoApp)
  ├── (tabs)/                  # Tab navigation (currently unused)
  └── modal.tsx                # Modal screen (currently unused)
components/                     # Reusable UI components (example templates)
SimpleTodoApp.js                # Main todo component (core feature)
```

### Key Concepts

#### SimpleTodoApp Component
- **Location**: `SimpleTodoApp.js` at project root (imported in `app/_layout.tsx`)
- **State Management**: React hooks only (`useState`) - no external state library
- **Styling**: React Native `StyleSheet` API (not CSS)
- **Icons**: Material Community Icons from `@expo/vector-icons`
- **Gradients**: `expo-linear-gradient` for background (use `import { LinearGradient } from 'expo-linear-gradient'`)

#### State Shape
```javascript
// todos: Array of objects
{ id: string, title: string, completed: boolean }

// newTaskText: string (input field value)
```

#### UI Patterns
- **Todo Item Actions**: Checkbox to toggle, close icon (on item id='6') to delete
- **Add Task**: Plus button + input field, trigger on Enter or checkmark tap
- **Input**: Conditional checkmark icon visible only when text is entered
- **Styling**: Gradient header, white content card with pinned header (8 pins), dividers between items

## Conventions

### File Organization
- **SimpleTodoApp.js**: Single-file React component at root (imported directly in layout)
- No sub-components or separate files for parts of the UI (monolithic approach)
- `app/_layout.tsx`: Minimal root layout that delegates to SimpleTodoApp

### React Patterns
- Functional components with hooks only
- Direct state updates with spread operator (e.g., `todos.map()`, `todos.filter()`)
- `onPress` / `onSubmitEditing` callbacks for React Native (not `onClick`)
- Material Community Icons: Use `item.completed ? 'checkbox-marked' : 'checkbox-blank-outline'` pattern for conditional icons

### Styling
- All styles defined in single `StyleSheet.create()` at component end
- Padding/margin use consistent 16px base unit or multiples
- Colors: Gradient colors (`#5E54F6`, `#F6A5CB`, `#C37151`), grays (`#999`, `#E0E0E0`), black text
- Shadow/elevation: Use both `elevation` (Android) and `shadowColor`/`shadowOpacity` (iOS)

### Running & Testing
- No automated test framework configured (manual testing via Expo Go, emulator, or web)
- See `TESTING_GUIDE.md` for manual test scenarios
- App runs on Android, iOS, web, or Expo Go (scan QR code)

## Important Notes

- **No persistence**: Todos are in-memory only; refreshing the app resets state
- **ESLint**: Config inherits from `eslint-config-expo` (flat config format)
- **Navigation**: Expo Router is set up but not actively used; app is single-screen
- **Web support**: Works in browser via `react-native-web`
- **TypeScript**: Project has TypeScript config, but SimpleTodoApp is JavaScript for simplicity

## References
- [Figma design](https://www.figma.com/design/X7SAhnhAfWuv83doEn0VWW/Simple-TODO)
- [Expo documentation](https://docs.expo.dev)
- [React Native StyleSheet API](https://reactnative.dev/docs/stylesheet)
- [Material Community Icons](https://icons.expo.fyi)
