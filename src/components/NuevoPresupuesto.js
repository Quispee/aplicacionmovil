import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

export default function NuevoPresupuesto({ presupuesto, setPresupuesto, setIsPresupuestoValid }) {
  const [input, setInput] = useState(String(presupuesto));

  const handleConfirm = () => {
    const numero = Number(input);
    if (isNaN(numero) || numero <= 0) {
      Alert.alert('Error', 'El presupuesto debe ser un número mayor que 0');
      return;
    }
    setPresupuesto(numero);
    setIsPresupuestoValid(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Coloca tu presupuesto</Text>
      <TextInput
        keyboardType="numeric"
        placeholder="Ej. 2000"
        value={input}
        onChangeText={setInput}
        style={styles.input}
      />
      <Pressable style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Guardar presupuesto</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 18, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#c7c7c7',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12
  },
  button: {
    backgroundColor: '#06b6d4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: { color: '#fff', fontWeight: '700' }
});
