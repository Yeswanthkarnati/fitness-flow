# FitnessFlow 🏋️

A multi-step onboarding app built with **React Native CLI + TypeScript** for the Lemon Studios assignment.

---

## 📱 App Overview

FitnessFlow is a guided fitness onboarding flow that collects user preferences across multiple steps and creates a personalised fitness plan. It demonstrates:

- Multi-step navigation with validation
- **Conditional steps** based on user input
- Local persistence with AsyncStorage
- Remote sync via MockAPI (REST)
- Resume capability on app reopen
- Clean state management with Context + useReducer

---

## 🔄 Flow Logic

```
Step 1: Age Range  →  Step 2: Fitness Goal  →  Step 3: Workout Preferences
                                    ↓
           [If goal = "Lose Weight" or "Build Muscle"]
                     Step 4: Diet Preferences  (conditional)
                                    ↓
           [If age = "35–44" or "45+"]
                     Step 5: Health Conditions  (conditional)
                                    ↓
                          Final: Summary Screen
```

### Conditional Step Rules
| Step | Condition |
|------|-----------|
| Diet Preferences | Only shown if goal is **Lose Weight** or **Build Muscle** |
| Health Conditions | Only shown if age is **35–44** or **45+** |

---

## 🏗️ Architecture

```
src/
├── types/          → TypeScript interfaces & union types
├── utils/
│   └── constants.ts → Colors, step definitions, getActiveSteps()
├── services/
│   ├── api.ts      → MockAPI calls (POST/PUT/GET /progress)
│   └── storage.ts  → AsyncStorage wrapper
├── store/
│   └── FlowContext.tsx → Global state (Context + useReducer)
├── components/
│   ├── OptionCard.tsx  → Radio / multi-select card
│   ├── ProgressBar.tsx → Animated step progress
│   └── StepLayout.tsx  → Step wrapper with Next/Back footer
└── screens/
    ├── FlowScreen.tsx      → Route switcher
    ├── AgeStep.tsx
    ├── GoalStep.tsx
    ├── PreferencesStep.tsx
    ├── DietStep.tsx        → Conditional
    ├── HealthStep.tsx      → Conditional
    └── SummaryScreen.tsx
```

---

## 🧠 State Management

Using **React Context + useReducer** — the React-idiomatic pattern for medium-complexity state. Avoided Redux/Zustand to keep it simple and dependency-light.

The `FlowState` tracks:
- `currentStepIndex` — which step the user is on
- `formData` — all collected answers
- `completedSteps` — for progress indicator
- `remoteId` — MockAPI record ID for updates
- `isSyncing / syncError` — API state

`getActiveSteps(formData)` dynamically filters the full step list based on user answers — this is the heart of the conditional flow logic.

---

## 🌐 Backend Integration

Using **MockAPI** (https://mockapi.io) as the backend.

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/progress` | Create new progress record |
| PUT | `/progress/:id` | Update existing record |
| GET | `/progress/:id` | Fetch saved progress |

**Setup your own MockAPI:**
1. Go to https://mockapi.io → Create project
2. Add resource `progress` with schema:
   ```json
   {
     "id": "string",
     "currentStep": "number",
     "formData": "object",
     "completedSteps": "array",
     "updatedAt": "string"
   }
   ```
3. Copy your base URL → update `MOCKAPI_BASE_URL` in `src/utils/constants.ts`

---

## 💾 Resume Capability

1. **Local-first**: Every state change is auto-saved to AsyncStorage
2. **On app launch**: Load from AsyncStorage immediately (no flicker)
3. **Remote sync**: If a `remoteId` exists, also fetch latest from MockAPI
4. **Conflict resolution**: Remote wins (more up-to-date)

---

## ⚙️ Setup & Run

### Prerequisites
- Node.js ≥ 18
- React Native CLI environment set up ([RN Setup Guide](https://reactnative.dev/docs/set-up-your-environment))
- Android Studio (for Android) or Xcode (for iOS)

### Steps

```bash
# 1. Clone repo
git clone <your-repo-url>
cd FitnessFlow

# 2. Install dependencies
npm install

# 3. For iOS (Mac only)
cd ios && pod install && cd ..

# 4. Start Metro bundler
npm start

# 5a. Run on Android
npm run android

# 5b. Run on iOS
npm run ios
```

### Update MockAPI URL
In `src/utils/constants.ts`:
```ts
export const MOCKAPI_BASE_URL = 'https://YOUR_ID.mockapi.io/api/v1';
```

---

## 📦 Dependencies

| Package | Reason |
|---------|--------|
| `@react-native-async-storage/async-storage` | Local persistence |

No navigation library used intentionally — steps are rendered conditionally in `FlowScreen.tsx` to keep things simple and avoid over-engineering a linear flow.

---

## ✅ Assignment Checklist

| Feature | Status |
|---------|--------|
| 4–5 step flow | ✅ 5 steps (3 base + 2 conditional) |
| Input validation | ✅ Alert shown if required field empty |
| Next / Back navigation | ✅ |
| Progress indicator | ✅ Animated bar + dots + percentage |
| Conditional flow | ✅ Diet step + Health step conditionally shown |
| POST /progress | ✅ |
| GET /progress | ✅ |
| Resume capability | ✅ Local + Remote |
| Final summary | ✅ With edit buttons |
| Error handling + retry | ✅ |
| Local persistence | ✅ AsyncStorage |
| Clean state management | ✅ Context + useReducer |
| TypeScript | ✅ |

---

## 🎨 Design Decisions

- **Orange (#F4A623)** as primary — energetic, fitness-appropriate
- Cards with border highlight on selection — clear feedback
- Emoji per option — scannable and fun
- Conditional steps show a badge explaining *why* they're shown — transparency for the user
- Footer navigation always visible — no scroll needed to navigate

---

## 📹 Demo Video

[Link to demo video - to be added]

---

## 🔗 Submission Links

- GitHub: [your-repo-url]
- Demo Video: [your-video-url]

---

Built with ❤️ for Lemon Studios
