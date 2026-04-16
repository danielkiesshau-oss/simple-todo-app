# Simple Todo App - Testing Guide

## 📱 Project Overview
This is a React Native Expo app converted from the Figma Simple Todo design. It features a beautiful gradient background, todo list management, and a clean UI matching the Figma mockup.

## ✅ What's Included
- ✨ Gradient background (purple → coral)
- ✅ Toggle todo completion with checkboxes
- 🗑️ Delete todo items
- ➕ Add new tasks with input field
- 📌 Pinned header design from Figma
- 🎨 Styled with React Native StyleSheet
- 🎭 Material Community Icons integration

## 🚀 Quick Start

### 1. Navigate to the project
```bash
cd /home/danielkiesshau/documents/projects/youtube/yt-138/simple-todo-app
```

### 2. Start the development server
```bash
npm start
# or
npx expo start
```

### 3. Run on different platforms

**Android:**
```bash
npm run android
# or in the metro menu, press 'a'
```

**iOS (macOS only):**
```bash
npm run ios
# or in the metro menu, press 'i'
```

**Web:**
```bash
npm run web
# or in the metro menu, press 'w'
```

**Expo App (any device):**
- Press 's' in the metro menu
- Scan the QR code with Expo Go app
- Available on [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent) and [Apple App Store](https://apps.apple.com/app/apple-store/id982107779)

## 🧪 Testing Features

### Test Checklist
- [ ] **View Todo List**: Verify all 6 initial todos display correctly
- [ ] **Toggle Completion**: Click checkbox to mark/unmark as complete
  - Completed todos show strikethrough and gray color
  - Uncompleted todos show normal black text
- [ ] **Delete Todo**: Click the ✕ button on "External SSD/Monitor" to delete
- [ ] **Add New Todo**: 
  - Type text in the input field at the bottom
  - Press enter or click the checkmark button
  - New todo should appear in the list
- [ ] **Visual Design**: Verify gradient background and styling matches Figma
- [ ] **Responsive**: Test on different screen sizes

## 📁 Project Structure
```
simple-todo-app/
├── app/
│   ├── _layout.tsx          # Main app layout (updated to use SimpleTodoApp)
│   ├── (tabs)/              # Navigation tabs (not used)
│   └── modal.tsx            # Modal screen (not used)
├── SimpleTodoApp.js         # Main todo component ⭐
├── assets/                  # Images and icons
├── node_modules/            # Dependencies
├── package.json             # Project dependencies
└── README.md                # Original Expo README
```

## 📦 Dependencies
- `react-native-linear-gradient` - For the gradient background
- `@expo/vector-icons` - Material Community Icons
- `expo` - Expo framework
- `react-native` - React Native framework

## 🎯 Component Features

### SimpleTodoApp Component
Located in `SimpleTodoApp.js`

**State Management:**
- `todos` - Array of todo objects with id, title, completed status
- `newTaskText` - Input field value for new tasks

**Main Functions:**
- `toggleTodo(id)` - Mark todo as complete/incomplete
- `deleteTodo(id)` - Remove a todo
- `addTodo()` - Create new todo from input

**UI Elements:**
- Gradient header with title
- Pinned decorative header (8 pins)
- Scrollable todo list with dividers
- Add task button
- Text input for new tasks
- Checkbox icons (Material Community Icons)

## 🛠️ Troubleshooting

### Port Already in Use
If port 8081 is already in use:
```bash
npx expo start --clear
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### App Won't Load
```bash
npm run reset-project
npm install
npx expo start --clear
```

### Android Emulator Issues
- Make sure Android Studio is installed
- Run: `npx expo start --android --clear`

## 💡 Next Steps
- Customize colors in `SimpleTodoApp.js` (styles object)
- Add todo persistence with AsyncStorage
- Add animations with Reanimated
- Implement categories/filtering
- Add due dates
- Integrate with a backend API

## 📚 Resources
- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [Figma Design](https://www.figma.com/design/X7SAhnhAfWuv83doEn0VWW/Simple-TODO)
- [Material Icons Reference](https://icons.expo.fyi)

## ✨ Notes
This project uses:
- **TypeScript** setup (but SimpleTodoApp is JavaScript for simplicity)
- **Expo Router** for navigation
- **React Native** StyleSheet for styling
- **React Hooks** for state management

Enjoy testing! 🎉
