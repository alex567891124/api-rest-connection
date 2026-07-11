import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { deleteItem } from '../services/api';

export default function DetailScreen({ route, navigation }) {
  const { item } = route.params;
  const [eliminando, setEliminando] = useState(false);

  const confirmarEliminacion = () => {
    Alert.alert(
      'Eliminar item',
      '¿Estás seguro de que deseas eliminar este item?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: eliminarRegistro,
        },
      ]
    );
  };

  const eliminarRegistro = async () => {
    try {
      setEliminando(true);

      await deleteItem(item.id);

      Alert.alert(
        'Registro eliminado',
        'El item se eliminó correctamente.',
        [
          {
            text: 'Aceptar',
            onPress: () => navigation.navigate('Mis Tareas'),
          },
        ]
      );
    } catch (error) {
      console.log('Error al eliminar:', error);

      Alert.alert(
        'Error',
        'No se pudo eliminar el item.'
      );
    } finally {
      setEliminando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Título
      </Text>

      <Text style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.label}>
        Descripción
      </Text>

      <Text style={styles.description}>
        {item.description}
      </Text>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() =>
          navigation.navigate('Editar Item', { item })
        }
        disabled={eliminando}
      >
        <Text style={styles.buttonText}>
          Editar item
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.deleteButton,
          eliminando && styles.buttonDisabled,
        ]}
        onPress={confirmarEliminacion}
        disabled={eliminando}
      >
        {eliminando ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Eliminar item
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#FFFFFF',
  },

  label: {
    fontSize: 16,
    color: '#777777',
    marginBottom: 8,
    marginTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111111',
  },

  description: {
    fontSize: 18,
    color: '#444444',
    lineHeight: 28,
    marginTop: 5,
  },

  editButton: {
    backgroundColor: '#7C3AED',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 40,
  },

  deleteButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});