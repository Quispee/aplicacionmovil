import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { formatearFecha, formatearCantidad } from '../helpers';

export default function Gasto({ gasto, setModalVisible, gastoEdit, handleEliminarGasto }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.nombre}>{gasto.nombre}</Text>
        <Text style={styles.categoria}>{gasto.categoria} · {formatearFecha(gasto.fecha)}</Text>
      </View>

      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.cantidad}>{formatearCantidad(gasto.cantidad)}</Text>

        <View style={styles.actions}>
          <Pressable style={styles.edit} onPress={() => { gastoEdit(gasto); setModalVisible(true); }}>
            <Text style={styles.actionText}>Editar</Text>
          </Pressable>
          <Pressable style={styles.delete} onPress={() => handleEliminarGasto(gasto.id)}>
            <Text style={styles.actionText}>Eliminar</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginVertical: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nombre: { fontWeight: '700' },
  categoria: { color: '#6b7280' },
  cantidad: { fontWeight: '700', marginBottom: 8 },
  actions: { flexDirection: 'row' },
  edit: { marginRight: 8, backgroundColor: '#06b6d4', padding: 6, borderRadius: 6 },
  delete: { backgroundColor: '#ef4444', padding: 6, borderRadius: 6 },
  actionText: { color: '#fff', fontWeight: '700' }
});
