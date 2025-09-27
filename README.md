# Water Tracker App 💧

A simple and intuitive water tracking app built with React Native and Expo. Track your daily water intake with a beautiful, minimalist interface.

## Features

- **Simple Interface**: Clean, easy-to-use design focused on tracking water consumption
- **Daily Goals**: Set and track progress towards your daily water intake goal (default: 2L)
- **Haptic Feedback**: Enjoy satisfying haptic feedback when adding water
- **Persistent Storage**: Your progress is automatically saved and persists between app sessions
- **Auto Reset**: Automatically resets daily at midnight
- **Undo Functionality**: Long press to undo the last water entry

## Screenshots

The app features a circular button for adding water glasses, a progress bar showing daily goal completion, and displays current consumption in both glasses and liters.

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/water-tracker.app.git
cd water-tracker.app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
# For iOS
npm run ios

# For Android
npm run android

# For Web
npm run web
```

## Usage

1. **Add Water**: Tap the blue circular button to add a glass of water (250ml)
2. **View Progress**: See your daily progress in the progress bar and text display
3. **Undo**: Long press the button to undo the last water entry
4. **Daily Reset**: The app automatically resets at midnight

## Technical Details

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Storage**: AsyncStorage for local data persistence
- **Haptics**: Expo Haptics for tactile feedback
- **Safe Area**: React Native Safe Area Context for proper screen handling

## Project Structure

```
water-tracker.app/
├── App.tsx              # Main application component
├── app.json             # Expo configuration
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── assets/              # App icons and images
└── README.md           # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Expo](https://expo.dev/)
- Icons and assets designed for the app
- Inspired by the need for simple, effective hydration tracking
