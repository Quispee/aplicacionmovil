import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, StyleSheet, Modal, Pressable, ScrollView, Alert } from 'react-native';
import Header from './src/components/Header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';
import ControlPresupuesto from './src/components/ControlPresupuesto';
import FormularioGasto from './src/components/FormularioGasto';
import ListadoGastos from './src/components/ListadoGastos';
import globalStyles from './src/styles';
import { formatearFecha } from './src/helpers';

export default function App() {
  const [presupuesto, setPresupuesto] = useState(0);
  const [isPresupuestoValid, setIsPresupuestoValid] = useState(false);
  const [gastos, setGastos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [gastoEditar, setGastoEditar] = useState({});

  useEffect(() => {
    if (Object.keys(gastoEditar).length > 0) {
      setModalVisible(true);
    }
  }, [gastoEditar]);

  const handleGuardarGasto = (gasto) => {
    if (gasto.id) {
      // editar
      const gastosActualizados = gastos.map(g => g.id === gasto.id ? gasto : g);
      setGastos(gastosActualizados);
      setGastoEditar({});
      setModalVisible(false);
      return;
    }
    setGastos(prev => [gasto, ...prev]);
    setModalVisible(false);
  };

  const handleEliminarGasto = (id) => {
    Alert.alert('Eliminar gasto', '¿Deseas eliminar este gasto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        const pendientes = gastos.filter(g => g.id !== id);
        setGastos(pendientes);
      }}
    ]);
  };

  const gastoEdit = (gasto) => {
    setGastoEditar(gasto);
  };

  const resetApp = () => {
    Alert.alert('Reiniciar', '¿Deseas reiniciar presupuesto y gastos?', [
      { text: 'No', style: 'cancel' },
      { text: 'Si', onPress: () => {
        setPresupuesto(0);
        setGastos([]);
        setIsPresupuestoValid(false);
      }}
    ]);
  };

  return (
    <SafeAreaView style={globalStyles.appContainer}>
      <Header />
      <View style={globalStyles.content}>
        {!isPresupuestoValid ? (
          <NuevoPresupuesto
            presupuesto={presupuesto}
            setPresupuesto={setPresupuesto}
            setIsPresupuestoValid={setIsPresupuestoValid}
          />
        ) : (
          <View style={{ flex: 1 }}>
            <ControlPresupuesto
              presupuesto={presupuesto}
              gastos={gastos}
              resetApp={resetApp}
            />

            <ListadoGastos
              gastos={gastos}
              setModalVisible={setModalVisible}
              gastoEdit={gastoEdit}
              handleEliminarGasto={handleEliminarGasto}
            />

            <Pressable
              style={styles.buttonAdd}
              onPress={() => {
                setGastoEditar({});
                setModalVisible(true);
              }}
            >
              <Text style={styles.buttonText}>+ Añadir Gasto</Text>
            </Pressable>
          </View>
        )}
      </View>

      <Modal visible={modalVisible} animationType="slide">
        <FormularioGasto
          handleGuardarGasto={handleGuardarGasto}
          setModalVisible={setModalVisible}
          gastoEditar={gastoEditar}
          setGastoEditar={setGastoEditar}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  buttonAdd: {
    backgroundColor: '#0f766e',
    padding: 15,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700'
  }
});
