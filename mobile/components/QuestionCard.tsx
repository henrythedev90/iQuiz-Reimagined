import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  questionText: string;
  children: React.ReactNode;
}

export function QuestionCard({
  questionNumber,
  totalQuestions,
  questionText,
  children,
}: QuestionCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.badge}>
        Question {questionNumber} of {totalQuestions}
      </Text>
      <Text style={styles.question}>{questionText}</Text>
      <View style={styles.answers}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 20,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  badge: {
    fontSize: 12,
    color: '#a0a0a0',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 24,
    lineHeight: 28,
  },
  answers: {
    gap: 0,
  },
});
