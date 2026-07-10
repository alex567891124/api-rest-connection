import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function DetailScreen({ route }) {
  const { item } = route.params;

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
  },

  label: {
    fontSize: 16,
    color: '#777',
    marginBottom: 8,
    marginTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  description: {
    fontSize: 18,
    color: '#444',
    lineHeight: 26,
  },
});