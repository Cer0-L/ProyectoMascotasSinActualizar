import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function ReportScreen() {
  const [petName, setPetName] = useState('');
  const [description, setDescription] = useState('');

  const handleReport = () => {
    if (!petName || !description) {
      Alert.alert('Error', 'Por favor llena todos los campos.');
      return;
    }
    Alert.alert('Éxito', `Reporte de ${petName} guardado correctamente.`);
    setPetName('');
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reportar Mascota Perdida</Text>
      
      <View style={styles.imagePlaceholder}>
        <Text style={styles.imageText}>[ Área para Cámara / Galería ]</Text>
      </View>

      <Text style={styles.label}>Nombre de la mascota</Text>
      <TextInput
        style={styles.input}
        value={petName}
        onChangeText={setPetName}
        placeholder="Ej. Firulais"
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={description}
        onChangeText={setDescription}
        placeholder="Color, tamaño, lugar donde se perdió..."
        multiline
        numberOfLines={4}
      />

      <View style={styles.gpsPlaceholder}>
        <Text style={styles.gpsText}>[ Botón para Capturar GPS ]</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleReport}>
        <Text style={styles.buttonText}>Guardar Reporte</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  imagePlaceholder: {
    height: 150,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#bdbdbd',
    borderStyle: 'dashed',
  },
  imageText: {
    color: '#757575',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  gpsPlaceholder: {
    padding: 15,
    backgroundColor: '#E0F7FA',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#B2EBF2',
  },
  gpsText: {
    color: '#00838F',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#00B8D4',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
