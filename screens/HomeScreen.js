import React from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Menú de navegación
      </Text>

      <View style={styles.button}>
        <Button
          title="Ver listado"
          onPress={() => navigation.navigate('Mis Tareas')}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Agregar nueva tarea"
          onPress={() => navigation.navigate('Nueva Tarea')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
  },

  button: {
    width: '80%',
    marginVertical: 10,
  },
});