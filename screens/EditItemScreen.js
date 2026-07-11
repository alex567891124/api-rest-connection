import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { updateItem } from '../services/api';

export default function EditItemScreen({ route, navigation }) {
  const { item } = route.params;

  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description);
  const [guardando, setGuardando] = useState(false);

  const guardarCambios = async () => {
    if (title.trim() === '' || description.trim() === '') {
      Alert.alert(
        'Campos incompletos',
        'Escribe el título y la descripción.'
      );
      return;
    }

    try {
      setGuardando(true);

      const itemActualizado = {
        title: title.trim(),
        description: description.trim(),
      };

      await updateItem(item.id, itemActualizado);

      Alert.alert(
        'Registro actualizado',
        'El item se modificó correctamente.',
        [
          {
            text: 'Aceptar',
            onPress: () => navigation.navigate('Mis Tareas'),
          },
        ]
      );
    } catch (error) {
      console.log('Error al actualizar:', error);

      Alert.alert(
        'Error',
        'No se pudo actualizar el item.'
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Editar item
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Descripción"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TouchableOpacity
        style={[
          styles.button,
          guardando && styles.buttonDisabled,
        ]}
        onPress={guardarCambios}
        disabled={guardando}
      >
        {guardando ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Guardar cambios
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#999999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 18,
    fontSize: 16,
  },

  descriptionInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },

  button: {
    backgroundColor: '#7C3AED',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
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