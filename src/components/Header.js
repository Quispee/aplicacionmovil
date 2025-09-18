import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Planificador de Gastos</Text>
      <Text style={styles.subtitle}>Controla tu presupuesto y gastos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#06b6d4',
    paddingVertical: 20,
    paddingHorizontal: 16
  },
  title: {
    fontSize: 22,
    color: '#fff',
    fontWeight: '700'
  },
  subtitle: {
    color: '#e0f7fa',
    marginTop: 4
  }
});
