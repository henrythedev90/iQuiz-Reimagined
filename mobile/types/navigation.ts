import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './quiz';

export type AuthScreenProps = NativeStackScreenProps<RootStackParamList, 'Auth'>;
export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type QuizScreenProps = NativeStackScreenProps<RootStackParamList, 'Quiz'>;
export type ResultsScreenProps = NativeStackScreenProps<RootStackParamList, 'Results'>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
