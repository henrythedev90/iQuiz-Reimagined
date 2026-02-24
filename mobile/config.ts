/**
 * Backend API base URL.
 * - Development: run backend with `npm run dev` and use your machine's IP or:
 *   - iOS Simulator: http://localhost:3000
 *   - Android Emulator: http://10.0.2.2:3000
 * - Production: your Vercel deployment URL
 */
export const API_BASE_URL = __DEV__
  ? 'http://localhost:3000'
  : 'https://your-backend.vercel.app';
