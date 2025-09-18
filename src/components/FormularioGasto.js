import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { generarId } from '../helpers';

export default function FormularioGasto({ handleGuardarGasto, setModalVisible, gastoEditar, setGastoEditar }) {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [categoria, setCategoria] = useState('Alimento');

  useEffect(() => {
    if (gastoEditar && gastoEditar.id) {
      setNombre(gastoEditar.nombre);
      setCantidad(String(gastoEditar.cantidad));
      setCategoria(gastoEditar.categoria);
    }
  }, [gastoEditar]);

  const handleSubmit = () => {
    if (!nombre || !cantidad) {
      window.alert('Todos los campos son obligatorios');
      return;
    }

    const numero = Number(cantidad);
    if (isNaN(numero) || numero <= 0) {
      window.alert('Cantidad inválida');
      return;
    }

    const gasto = {
      id: gastoEditar.id ? gastoEditar.id : generarId(),
      nombre,
      cantidad: numero,
      categoria,
      fecha: gastoEditar.fecha ? gastoEditar.fecha : Date.now()
    };

    handleGuardarGasto(gasto);   // guardar en App.js
    limpiarFormulario();         // limpiar campos
    setModalVisible(false);      // cerrar modal
  };

  const limpiarFormulario = () => {
    setNombre('');
    setCantidad('');
    setCategoria('Alimento');
    setGastoEditar({});
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{gastoEditar.id ? 'Editar Gasto' : 'Nuevo Gasto'}</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          value={nombre}
          onChangeText={setNombre}
          style={styles.input}
          placeholder="Ej. Supermercado"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Cantidad</Text>
        <TextInput
          keyboardType="numeric"
          value={cantidad}
          onChangeText={setCantidad}
          style={styles.input}
          placeholder="Ej. 150"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Categoría</Text>
        {/* Usamos select nativo para Web */}
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          style={{
            padding: 8,
            borderRadius: 6,
            border: '1px solid #ccc',
            width: '100%',
          }}
        >
          <option value="Alimento">Alimento</option>
          <option value="Transporte">Transporte</option>
          <option value="Servicios">Servicios</option>
          <option value="Hogar">Hogar</option>
          <option value="Ocio">Ocio</option>
          <option value="Salud">Salud</option>
        </select>
      </View>

      <View style={styles.buttonsRow}>
        <Pressable style={[styles.button, { backgroundColor: '#06b6d4' }]} onPress={handleSubmit}>
          <Text style={styles.buttonText}>
            {gastoEditar.id ? 'Guardar cambios' : 'Agregar Gasto'}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.button, { backgroundColor: '#ef4444' }]}
          onPress={() => {
            setModalVisible(false);
            setGastoEditar({});
          }}
        >
          <Text style={styles.buttonText}>Cancelar</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f8fafc', flex: 1 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  field: { marginBottom: 12 },
  label: { fontWeight: '700', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 6, padding: 10, width: '100%' },
  buttonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },
  button: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center', marginHorizontal: 6 },
  buttonText: { color: '#fff', fontWeight: '700' }
});
