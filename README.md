# ApexFit - 健身肌肉图谱App

A cross-platform mobile fitness application that provides interactive muscle anatomy mapping, helping users understand which muscle groups are targeted by specific exercises.

## Features

- **Interactive Muscle Map** — SVG-based human body diagram with selectable muscle groups
- **Exercise Database** — Curated exercises organized by muscle group (primary + secondary)
- **Workout Tracking** — Log and track your workouts over time
- **Muscle Group Details** — Learn about each muscle group, its function, and how to train it effectively
- **User Profile** — Track personal stats and workout history

## Tech Stack

- [React Native](https://reactnative.dev/) (via [Expo](https://expo.dev/))
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/) — tab + stack navigation
- [react-native-svg](https://github.com/software-mansion/react-native-svg) — muscle map SVG rendering

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (macOS) or Android Studio (for Android emulator)
- Or the [Expo Go](https://expo.dev/client) app on your physical device

### Installation

```bash
git clone https://github.com/WaHaiLong/apexfit.git
cd apexfit
npm install
```

### Running the App

```bash
npx expo start
```

Then scan the QR code with Expo Go, or press `i` for iOS simulator / `a` for Android emulator.

## Project Structure

```
apexfit/
├── app.json              # Expo app configuration
├── babel.config.js       # Babel configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies
└── src/
    ├── screens/
    │   ├── HomeScreen.tsx         # Dashboard / home
    │   ├── MuscleMapScreen.tsx    # Interactive muscle map
    │   ├── WorkoutScreen.tsx      # Workout tracking
    │   └── ProfileScreen.tsx      # User profile
    ├── components/
    │   ├── MuscleMap/
    │   │   ├── MuscleMap.tsx      # SVG muscle diagram
    │   │   └── MuscleGroup.tsx    # Individual muscle group
    │   ├── WorkoutCard.tsx        # Workout summary card
    │   └── ExerciseList.tsx       # Exercise list component
    ├── navigation/
    │   └── AppNavigator.tsx       # Navigation configuration
    ├── data/
    │   ├── muscles.ts             # Muscle group data
    │   └── exercises.ts           # Exercise database
    ├── types/
    │   └── index.ts               # Shared TypeScript types
    └── theme/
        ├── colors.ts              # Color palette
        └── typography.ts          # Typography styles
```

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

## License

MIT
