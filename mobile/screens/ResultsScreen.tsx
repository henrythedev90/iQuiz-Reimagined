import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { ResultsScreenProps } from '../types/navigation';

export function ResultsScreen({ route, navigation }: ResultsScreenProps) {
  const { score, total } = route.params;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Results</Text>
      <View style={styles.scoreBox}>
        <Text style={styles.score}>{score}</Text>
        <Text style={styles.total}>/ {total}</Text>
      </View>
      <Text style={styles.percentage}>{percentage}%</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Play Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 24,
  },
  scoreBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  score: {
    fontSize: 56,
    fontWeight: '800',
    color: '#e94560',
  },
  total: {
    fontSize: 28,
    color: '#a0a0a0',
    marginLeft: 4,
  },
  percentage: {
    fontSize: 20,
    color: '#a0a0a0',
    marginBottom: 48,
  },
  button: {
    backgroundColor: '#e94560',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});
