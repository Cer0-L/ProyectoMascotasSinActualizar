import React from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen() {
  const moreliaRegion = {
    latitude: 19.7027,
    longitude: -101.1924,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map}
        initialRegion={moreliaRegion}
        showsUserLocation={true}
      >
        <Marker 
          coordinate={{ latitude: 19.7050, longitude: -101.1900 }}
          title="Firulais"
          description="Perrito criollo"
          pinColor="orange"
        />
        <Marker 
          coordinate={{ latitude: 19.6990, longitude: -101.1950 }}
          title="Michi"
          description="Gato negro"
          pinColor="purple"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
