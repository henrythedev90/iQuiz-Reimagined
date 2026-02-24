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

export interface Quiz {
  quizId: string;
  questions: QuizQuestion[];
}

export interface StartQuizResponse {
  quizId: string;
  questions: QuizQuestion[];
}

export type RootStackParamList = {
  Auth: undefined;
  Home: undefined;
  Quiz: { quizId: string; questions: QuizQuestion[] };
  Results: { score: number; total: number };
};
