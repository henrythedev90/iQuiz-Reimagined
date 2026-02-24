import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { AuthScreenProps } from '../types/navigation';

export function AuthScreen({ navigation }: AuthScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>iQuiz</Text>
      <Text style={styles.subtitle}>Music Quiz</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Enter</Text>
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
    fontSize: 48,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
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
