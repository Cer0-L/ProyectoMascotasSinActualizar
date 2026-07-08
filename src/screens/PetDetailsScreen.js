import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function PetDetailsScreen({ route }) {
  // Recibimos los datos de la mascota desde la navegación
  const { pet } = route.params;

  // Coordenadas simuladas donde se perdió (Morelia)
  const initialRegion = {
    latitude: 19.7027,
    longitude: -101.1924,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  };

  return (
    <ScrollView style={styles.container}>
      {pet.image ? (
        <Image source={{ uri: pet.image }} style={styles.imagePlaceholder} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imageText}>Foto de {pet.name}</Text>
        </View>
      )}
      
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{pet.name}</Text>
        <Text style={styles.date}>Visto el: {pet.date}</Text>
        
        <Text style={styles.sectionTitle}>Descripción</Text>
        <Text style={styles.description}>{pet.description}</Text>
        
        <Text style={styles.sectionTitle}>Última ubicación conocida</Text>
      </View>
      
      <View style={styles.mapContainer}>
        <MapView 
          style={styles.map}
          initialRegion={initialRegion}
        >
          <Marker 
            coordinate={{ latitude: 19.7027, longitude: -101.1924 }}
            title={pet.name}
            description="Lugar donde se le vio por última vez"
          />
        </MapView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imagePlaceholder: {
    width: '100%',
    height: 250,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    color: '#757575',
    fontSize: 18,
  },
  infoContainer: {
    padding: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  date: {
    fontSize: 14,
    color: '#00B8D4',
    fontWeight: '600',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },
  mapContainer: {
    height: 250,
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
