# iQuiz – Music Quiz App

Mobile Music Quiz app inspired by iPod iQuiz. Week 1 foundation: React Native (Expo) + Next.js API, mock quiz, navigation, and reusable components.

## Project structure

- **`/mobile`** – React Native (Expo) + TypeScript app
- **`/backend`** – Next.js API (Vercel-ready)

## Quick start

### Backend (API)

```bash
cd backend
npm install
npm run dev
```

API runs at **http://localhost:3000**.  
Mock quiz: **POST** `http://localhost:3000/api/quiz/start`.

### Mobile app

```bash
cd mobile
npm install
npm start
```

Then press **i** for iOS simulator or **a** for Android emulator.

**Using a physical device or Android emulator:**  
Update `mobile/config.ts` so `API_BASE_URL` in dev points to your machine’s IP (e.g. `http://192.168.1.x:3000`). Use `http://10.0.2.2:3000` for Android emulator.

## Flow

1. **Auth** → Enter
2. **Home** → Start Quiz (fetches quiz from backend)
3. **Quiz** → 3 questions, 10s timer, 4 answers, score tracking
4. **Results** → Score and “Play Again”
5. **Play Again** → Back to Home

## Tech stack

- **Frontend:** React Native (Expo), TypeScript, React Navigation (stack), Axios
- **Backend:** Next.js (App Router), TypeScript, mock data (no DB yet)
- **Later:** PostgreSQL, Spotify (not in scope for Week 1)

## Folder structure (mobile)

- `screens/` – Auth, Home, Quiz, Results
- `components/` – QuestionCard, AnswerButton, Timer
- `services/` – API client (quiz start)
- `types/` – Quiz, navigation param types
- `navigation/` – Root stack navigator
