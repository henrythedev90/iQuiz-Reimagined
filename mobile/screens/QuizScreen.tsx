import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import type { QuizScreenProps } from '../types/navigation';
import type { QuizQuestion, QuizAnswer } from '../types/quiz';
import { QuestionCard, AnswerButton, Timer } from '../components';

const TIMER_SECONDS = 10;

export function QuizScreen({ route, navigation }: QuizScreenProps) {
  const { questions } = route.params;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [timerActive, setTimerActive] = useState(true);

  const question = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleAnswer = useCallback(
    (answer: QuizAnswer) => {
      if (answered) return;
      setAnswered(true);
      setTimerActive(false);
      const newScore = score + (answer.isCorrect ? 1 : 0);
      if (answer.isCorrect) setScore((s) => s + 1);

      const goNext = () => {
        if (isLastQuestion) {
          navigation.replace('Results', { score: newScore, total: questions.length });
        } else {
          setCurrentIndex((i) => i + 1);
          setAnswered(false);
          setTimerActive(true);
        }
      };

      setTimeout(goNext, 800);
    },
    [answered, isLastQuestion, navigation, questions.length, score]
  );

  const handleTimerComplete = useCallback(() => {
    if (answered) return;
    setAnswered(true);
    setTimerActive(false);
    const goNext = () => {
      if (isLastQuestion) {
        navigation.replace('Results', { score, total: questions.length });
      } else {
        setCurrentIndex((i) => i + 1);
        setAnswered(false);
        setTimerActive(true);
      }
    };
    setTimeout(goNext, 500);
  }, [answered, isLastQuestion, navigation, questions.length, score]);

  if (!question) return null;

  return (
    <View style={styles.container}>
      <View style={styles.timerWrap}>
        <Timer
          key={currentIndex}
          seconds={TIMER_SECONDS}
          onComplete={handleTimerComplete}
          isActive={timerActive}
        />
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <QuestionCard
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          questionText={question.text}
        >
          {question.answers.map((answer) => (
            <AnswerButton
              key={answer.id}
              text={answer.text}
              onPress={() => handleAnswer(answer)}
              disabled={answered}
            />
          ))}
        </QuestionCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  timerWrap: {
    paddingTop: 16,
    paddingBottom: 8,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
});
