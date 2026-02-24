import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TimerProps {
  seconds: number;
  onComplete: () => void;
  isActive: boolean;
}

export function Timer({ seconds, onComplete, isActive }: TimerProps) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (!isActive || remaining <= 0) {
      if (remaining <= 0) onComplete();
      return;
    }
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isActive, onComplete]);

  useEffect(() => {
    setRemaining(seconds);
  }, [seconds]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{remaining}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#1a1a2e',
    borderRadius: 8,
    alignSelf: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: '700',
    color: '#eee',
  },
});
