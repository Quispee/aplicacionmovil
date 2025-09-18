import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Gasto from './Gasto';

export default function ListadoGastos({ gastos, setModalVisible, gastoEdit, handleEliminarGasto }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Listado de Gastos</Text>
      {gastos.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 8 }}>No hay gastos aún</Text>
      ) : (
        <FlatList
          data={gastos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Gasto
              gasto={item}
              setModalVisible={setModalVisible}
              gastoEdit={gastoEdit}
              handleEliminarGasto={handleEliminarGasto}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { margin: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 }
});
