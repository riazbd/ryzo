# Ryzo — Habit Tracking App

Build habits that last. Break the ones that don't.

Ryzo is a mobile app that helps you acquire good habits and quit bad ones — with streaks, progress tracking, urge logging, and a compassionate approach to setbacks.

---

## Features

### Good Habits
- Daily or weekly frequency tracking
- Tap-to-complete with animated feedback and haptics
- Streak tracking (current + best) and 30-day completion rate
- Scheduled reminders at custom times

### Bad Habit Quit Tracker
- Days-clean counter with milestone badges (1d → 365d)
- **Log Urge** — record an urge without relapsing (intensity + trigger)
- **Relapse with compassion** — supportive reset that preserves all history
- Full urge history and resilience stats

### Progress
- Weekly bar chart and animated completion rate ring
- Streak leaderboard across all habits
- Heatmap calendar per habit

### Achievements
14 achievements across 4 rarity tiers (Common → Legendary):
- Streak milestones: 3d, 7d, 30d, 100d, 365d
- Bad habit milestones: 1d, 7d, 30d clean
- Special: Perfect Day, Early Bird, Willpower, Committed

### Other
- Firebase Auth (email/password)
- Offline-first via Firestore persistent cache
- Optimistic UI — never waits for network
- Push notifications via Expo
- Onboarding flow with habit suggestions
- Dark theme, Inter font

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo (managed) |
| Language | TypeScript |
| Backend | Firebase Firestore + Auth |
| State | Zustand |
| Styling | NativeWind (Tailwind CSS) |
| Animation | react-native-reanimated + Lottie |
| Navigation | React Navigation v7 |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- A Firebase project ([console.firebase.google.com](https://console.firebase.google.com))

### 1. Clone and install

```bash
git clone https://github.com/riazbd/ryzo.git
cd ryzo
npm install
```

### 2. Configure Firebase

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Then in your Firebase project:
- Enable **Email/Password** authentication
- Create a **Firestore** database (production mode)
- Copy the security rules from the section below

### 3. Run

```bash
npm start          # Expo dev server
npm run android    # Android
npm run ios        # iOS (macOS only)
```

---

## Firebase Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth.uid == uid;
    }
    match /categories/{doc} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
```

---

## Project Structure

```
src/
├── screens/
│   ├── auth/          # Welcome, SignIn, SignUp, ForgotPassword
│   ├── onboarding/    # Goal, FirstHabit, Notifications
│   ├── today/         # TodayScreen, HabitDetailScreen
│   ├── habits/        # HabitsScreen, AddHabit, EditHabit
│   ├── progress/      # ProgressScreen, AchievementsScreen
│   └── profile/       # ProfileScreen, Settings
├── stores/            # Zustand: auth, habits, completions, achievements, ui
├── services/firebase/ # Firestore CRUD for habits, completions, urges, relapses
├── lib/               # Pure logic: streakCalculator, achievementEngine, scheduler
├── config/            # Achievement definitions, categories, icons, quotes
└── types/             # TypeScript interfaces
```

---

## License

MIT
