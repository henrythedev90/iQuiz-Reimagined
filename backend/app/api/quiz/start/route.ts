import { NextResponse } from 'next/server';

export interface QuizAnswer {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  text: string;
  answers: QuizAnswer[];
}

export interface StartQuizResponse {
  quizId: string;
  questions: QuizQuestion[];
}

const MOCK_QUIZ: StartQuizResponse = {
  quizId: 'mock-quiz-1',
  questions: [
    {
      id: 'q1',
      text: 'Which band sang "Bohemian Rhapsody"?',
      answers: [
        { id: 'a1', text: 'The Beatles', isCorrect: false },
        { id: 'a2', text: 'Queen', isCorrect: true },
        { id: 'a3', text: 'Led Zeppelin', isCorrect: false },
        { id: 'a4', text: 'Pink Floyd', isCorrect: false },
      ],
    },
    {
      id: 'q2',
      text: 'Who is known as the "King of Pop"?',
      answers: [
        { id: 'a1', text: 'Elvis Presley', isCorrect: false },
        { id: 'a2', text: 'Prince', isCorrect: false },
        { id: 'a3', text: 'Michael Jackson', isCorrect: true },
        { id: 'a4', text: 'Freddie Mercury', isCorrect: false },
      ],
    },
    {
      id: 'q3',
      text: 'Which instrument is John Bonham famous for playing?',
      answers: [
        { id: 'a1', text: 'Guitar', isCorrect: false },
        { id: 'a2', text: 'Bass', isCorrect: false },
        { id: 'a3', text: 'Drums', isCorrect: true },
        { id: 'a4', text: 'Keyboards', isCorrect: false },
      ],
    },
  ],
};

export async function POST() {
  const response = NextResponse.json(MOCK_QUIZ);
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  return response;
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
