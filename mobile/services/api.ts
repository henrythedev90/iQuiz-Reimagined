import axios from 'axios';
import type { StartQuizResponse } from '../types/quiz';
import { API_BASE_URL } from '../config';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export async function startQuiz(): Promise<StartQuizResponse> {
  const { data } = await api.post<StartQuizResponse>('/api/quiz/start');
  return data;
}
