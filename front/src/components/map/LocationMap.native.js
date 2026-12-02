import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';

const defaultRegion = {
  latitude: 48.8566,
  longitude: 2.3522,
  latitudeDelta: 0.18,
  longitudeDelta: 0.18,
};

const LocationMap = ({
  region = defaultRegion,
  listings = [],
  selectedPoint = null,
  onRegionChangeComplete,
  onPointChange,
  onListingPress,
}) => {
  return (
    <MapView
      style={styles.map}
      initialRegion={region}
      region={region}
      onRegionChangeComplete={onRegionChangeComplete}
      onPress={(event) => {
        const coordinate = event?.nativeEvent?.coordinate;
        if (coordinate && onPointChange) onPointChange(coordinate);
      }}
    >
      {listings
        .filter((listing) => listing?.latitude != null && listing?.longitude != null)
        .map((listing) => (
          <Marker
            key={listing.id}
            coordinate={{ latitude: Number(listing.latitude), longitude: Number(listing.longitude) }}
            onPress={() => onListingPress?.(listing)}
          >
            <View style={styles.marker}>
              <Ionicons name="car-sport" size={14} color="#fff" />
            </View>
          </Marker>
        ))}

      {selectedPoint ? (
        <Marker coordinate={selectedPoint}>
          <View style={[styles.marker, styles.selectedMarker]}>
            <Ionicons name="location" size={16} color="#fff" />
          </View>
        </Marker>
      ) : null}
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  marker: {
    minWidth: 28,
    minHeight: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5f49ff',
    borderWidth: 2,
    borderColor: '#fff',
    paddingHorizontal: 4,
  },
  selectedMarker: {
    backgroundColor: '#ff6b35',
  },
});

export default LocationMap;
