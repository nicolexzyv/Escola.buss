import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import busService from '../services/busService';

export const MapScreen = ({ navigation }) => {
  const [buses, setBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mapRegion, setMapRegion] = useState({
    latitude: -25.4168,
    longitude: -49.0639,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });

  useEffect(() => {
    // Carregar ônibus iniciais
    setBuses(busService.getAllBuses());
    setLoading(false);

    // Iniciar atualizações em tempo real
    busService.startRealtimeUpdates((updatedBuses) => {
      setBuses([...updatedBuses]);
    });

    return () => {
      busService.stopRealtimeUpdates();
    };
  }, []);

  const handleBusPress = (bus) => {
    setSelectedBus(bus);
    navigation.navigate('BusDetail', { busId: bus.id });
  };

  const handleMapPress = (e) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    const nearest = busService.getNearestBus(latitude, longitude);
    
    if (nearest) {
      Alert.alert(
        'Ônibus Mais Próximo',
        `${nearest.bus.name}\nDistância: ${nearest.distance} km`,
        [
          {
            text: 'Ver Detalhes',
            onPress: () => handleBusPress(nearest.bus),
          },
          { text: 'Cancelar', onPress: () => {} },
        ]
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  // Obter histórico de localização do ônibus selecionado se houver
  const selectedBusHistory = selectedBus
    ? busService.getBusLocationHistory(selectedBus.id)
    : [];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={mapRegion}
        onPress={handleMapPress}
      >
        {/* Desenhar histórico do ônibus selecionado */}
        {selectedBusHistory.length > 0 && (
          <Polyline
            coordinates={selectedBusHistory.map(h => ({
              latitude: h.latitude,
              longitude: h.longitude,
            }))}
            strokeColor="#FF6B6B"
            strokeWidth={2}
            lineDashPattern={[5, 5]}
          />
        )}

        {/* Marcadores dos ônibus */}
        {buses.map(bus => (
          <Marker
            key={bus.id}
            coordinate={{
              latitude: bus.coordinates.latitude,
              longitude: bus.coordinates.longitude,
            }}
            onPress={() => handleBusPress(bus)}
            title={bus.name}
            description={bus.route}
            pinColor={
              bus.status === 'em trânsito'
                ? '#FFD700'
                : '#0066cc'
            }
          >
            <View style={styles.markerContainer}>
              <Text style={styles.markerText}>{bus.id}</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Informações do ônibus selecionado */}
      {selectedBus && (
        <View style={styles.busInfoContainer}>
          <View style={styles.busInfoContent}>
            <Text style={styles.busName}>{selectedBus.name}</Text>
            <Text style={styles.busRoute}>{selectedBus.route}</Text>
            <Text style={styles.busStatus}>
              Status: {selectedBus.status.toUpperCase()}
            </Text>
            <Text style={styles.busCapacity}>
              Passageiros: {selectedBus.currentPassengers}/{selectedBus.capacity}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedBus(null)}
          >
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Legenda de status */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#FFD700' }]} />
          <Text style={styles.legendText}>Em Trânsito</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#0066cc' }]} />
          <Text style={styles.legendText}>Parado</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#FFC700',
  },
  markerText: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#000',
  },
  busInfoContainer: {
    position: 'absolute',
    bottom: 60,
    left: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  busInfoContent: {
    flex: 1,
  },
  busName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  busRoute: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  busStatus: {
    fontSize: 11,
    color: '#0066cc',
    fontWeight: '600',
    marginBottom: 2,
  },
  busCapacity: {
    fontSize: 11,
    color: '#666',
  },
  closeButton: {
    padding: 8,
    marginLeft: 8,
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
  legend: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#333',
  },
});

export default MapScreen;
