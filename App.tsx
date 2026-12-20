import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

type NumberClassification = 'Genap' | 'Ganjil';

export default function App() {
  const [count, setCount] = useState<number>(0);

  const isEven: boolean = count % 2 === 0;
  const classification: NumberClassification = isEven ? 'Genap' : 'Ganjil';

  const handleDecrement = (): void => setCount((prev) => prev - 1);
  const handleIncrement = (): void => setCount((prev) => prev + 1);
  const handleReset = (): void => setCount(0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Counter App</Text>

      <View style={styles.displayCard}>
        <Text style={styles.countText}>{count}</Text>
        <View style={[styles.badge, isEven ? styles.evenBadge : styles.oddBadge]}>
          <Text style={styles.badgeText}>Bilangan {classification}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, styles.decrementBtn]}
          onPress={handleDecrement}
        >
          <Text style={styles.buttonText}>-1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.incrementBtn]}
          onPress={handleIncrement}
        >
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.resetBtn}
        onPress={handleReset}
      >
        <Text style={styles.resetText}>Reset</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 32,
  },
  displayCard: {
    width: '100%',
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    paddingVertical: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2E2E2E',
    marginBottom: 32,
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 72,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  badge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  evenBadge: {
    backgroundColor: '#1E3A5F',
  },
  oddBadge: {
    backgroundColor: '#4A2C1D',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    marginBottom: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  decrementBtn: {
    backgroundColor: '#2C2C2C',
    borderWidth: 1,
    borderColor: '#3E3E3E',
  },
  incrementBtn: {
    backgroundColor: '#4285F4',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  resetBtn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3E3E3E',
    alignItems: 'center',
  },
  resetText: {
    color: '#B0B0B0',
    fontSize: 16,
    fontWeight: '500',
  },
});