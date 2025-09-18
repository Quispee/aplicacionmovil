import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatearCantidad } from '../helpers';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ControlPresupuesto({ presupuesto, gastos, resetApp }) {
  const gastado = useMemo(() => gastos.reduce((s, g) => s + Number(g.cantidad), 0), [gastos]);
  const disponible = presupuesto - gastado;

  const categorias = {};
  gastos.forEach(g => {
    categorias[g.categoria] = (categorias[g.categoria] || 0) + Number(g.cantidad);
  });

  const data = {
    labels: Object.keys(categorias),
    datasets: [
      {
        data: Object.values(categorias),
        backgroundColor: ['#ef4444', '#f97316', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Presupuesto:</Text>
        <Text style={styles.value}>{formatearCantidad(presupuesto)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Gastado:</Text>
        <Text style={styles.value}>{formatearCantidad(gastado)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Disponible:</Text>
        <Text style={[styles.value, { color: disponible < 0 ? '#ef4444' : '#111' }]}>{formatearCantidad(disponible)}</Text>
      </View>

      {Object.keys(categorias).length > 0 ? (
        <Pie data={data} />
      ) : (
        <Text style={{ marginTop: 8 }}>Agrega gastos para ver la gráfica.</Text>
      )}

      <Text style={styles.reset} onPress={resetApp}>Reiniciar App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff', margin: 12, borderRadius: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 6 },
  label: { fontWeight: '700' },
  value: { fontWeight: '700' },
  reset: { marginTop: 12, color: '#ef4444', fontWeight: '700', cursor: 'pointer' }
});
