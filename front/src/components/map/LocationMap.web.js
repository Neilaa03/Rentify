import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Map, Marker } from 'pigeon-maps';
import { Ionicons } from '@expo/vector-icons';

const defaultCenter = [48.8566, 2.3522];
const defaultZoom = 11;

const provider = (x, y, z, dpr) => {
  return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
};

const LocationMap = ({
  center = defaultCenter,
  zoom = defaultZoom,
  listings = [],
  selectedPoint = null,
  onBoundsChanged,
  onPointChange,
  onListingPress,
}) => {
  return (
    <View style={styles.wrapper}>
      <Map
        center={center}
        zoom={zoom}
        height="100%"
        width="100%"
        provider={provider}
        animate
        mouseEvents
        touchEvents
        onClick={({ latLng }) => {
          if (latLng && onPointChange) onPointChange({ latitude: latLng[0], longitude: latLng[1] });
        }}
        onBoundsChanged={onBoundsChanged}
      >
        {listings
          .filter((listing) => listing?.latitude != null && listing?.longitude != null)
          .map((listing) => (
            <Marker
              key={listing.id}
              anchor={[Number(listing.latitude), Number(listing.longitude)]}
              onClick={() => onListingPress?.(listing)}
            >
              <View style={styles.marker}>
                <Ionicons name="car-sport" size={14} color="#fff" />
              </View>
            </Marker>
          ))}

        {selectedPoint ? (
          <Marker anchor={[selectedPoint.latitude, selectedPoint.longitude]}>
            <View style={[styles.marker, styles.selectedMarker]}>
              <Ionicons name="location" size={16} color="#fff" />
            </View>
          </Marker>
        ) : null}
      </Map>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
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
