import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
  ScrollView,
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import busService from '../services/busService';

export const MapScreen = ({ navigation }) => {
  const mapRef = useRef(null);
  const [buses, setBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [statusFilter, setStatusFilter] = useState('todos');
  const [mapRegion, setMapRegion] = useState({
    latitude: -25.4168,
    longitude: -49.0639,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  });

  useEffect(() => {
    // Carregar ônibus iniciais
    setBuses(busService.getAllBuses());
    setFilteredBuses(busService.getAllBuses());
    setLoading(false);

    // Iniciar atualizações em tempo real
    busService.startRealtimeUpdates((updatedBuses) => {
      setBuses([...updatedBuses]);
      filterBuses(updatedBuses, statusFilter, searchText);
    });

    return () => {
      busService.stopRealtimeUpdates();
    };
  }, []);

  const filterBuses = (busList, status, search) => {
    let filtered = busList;

    if (status !== 'todos') {
      filtered = filtered.filter(bus => bus.status === status);
    }

    if (search.trim()) {
      filtered = filtered.filter(
        bus =>
          bus.name.toLowerCase().includes(search.toLowerCase()) ||
          bus.id.includes(search) ||
          bus.driver.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredBuses(filtered);
  };

  const handleSearch = (text) => {
    setSearchText(text);
    filterBuses(buses, statusFilter, text);
    setShowSearchResults(text.trim().length > 0);
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    filterBuses(buses, status, searchText);
  };

  const handleBusPress = (bus) => {
    setSelectedBus(bus);
    // Animar câmera para o ônibus
    if (mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: bus.coordinates.latitude,
          longitude: bus.coordinates.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        },
        500
      );
    }
    setShowSearchResults(false);
  };

  const handleCenterMap = () => {
    if (mapRef.current) {
      mapRef.current.animateToRegion(mapRegion, 500);
    }
  };

  const handleZoom = (zoomIn) => {
    const newDelta = zoomIn
      ? mapRegion.latitudeDelta / 2
      : mapRegion.latitudeDelta * 2;
    
    setMapRegion({
      ...mapRegion,
      latitudeDelta: newDelta,
      longitudeDelta: newDelta,
    });
  };

  const handleSelectFromSearch = (bus) => {
    handleBusPress(bus);
    navigation.navigate('BusDetail', { busId: bus.id });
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

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Mapa */}
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={mapRegion}
        provider={PROVIDER_GOOGLE}
        showsUserLocation={true}
        showsCompass={false}
      >
        {/* Desenhar histórico do ônibus selecionado */}
        {selectedBusHistory.length > 0 && (
          <Polyline
            coordinates={selectedBusHistory.map(h => ({
              latitude: h.latitude,
              longitude: h.longitude,
            }))}
            strokeColor="#FF6B6B"
            strokeWidth={3}
            lineDashPattern={[8, 4]}
          />
        )}

        {/* Marcadores dos ônibus */}
        {filteredBuses.map(bus => (
          <Marker
            key={bus.id}
            coordinate={{
              latitude: bus.coordinates.latitude,
              longitude: bus.coordinates.longitude,
            }}
            onPress={() => handleBusPress(bus)}
            title={bus.name}
            description={bus.route}
          >
            <View
              style={[
                styles.markerContainer,
                selectedBus?.id === bus.id && styles.markerContainerSelected,
                bus.status === 'em trânsito'
                  ? styles.markerMoving
                  : styles.markerStopped,
              ]}
            >
              <Text style={styles.markerText}>{bus.id}</Text>
              {bus.status === 'em trânsito' && (
                <View style={styles.markerPulse} />
              )}
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Search Bar - Estilo Google Maps */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBarWrapper}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar ônibus, rota ou motorista..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={handleSearch}
          />
          {searchText.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                setSearchText('');
                setShowSearchResults(false);
              }}
            >
              <Text style={styles.clearButton}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Resultados de Busca */}
        {showSearchResults && filteredBuses.length > 0 && (
          <ScrollView style={styles.searchResults}>
            {filteredBuses.map(bus => (
              <TouchableOpacity
                key={bus.id}
                style={styles.searchResultItem}
                onPress={() => handleSelectFromSearch(bus)}
              >
                <View style={styles.resultIconContainer}>
                  <Text style={styles.resultIcon}>🚌</Text>
                </View>
                <View style={styles.resultContent}>
                  <Text style={styles.resultName}>{bus.name}</Text>
                  <Text style={styles.resultRoute}>{bus.route}</Text>
                  <Text style={styles.resultDriver}>{bus.driver}</Text>
                </View>
                <View style={styles.resultStatus}>
                  <View
                    style={[
                      styles.statusDot,
                      bus.status === 'em trânsito'
                        ? styles.statusActive
                        : styles.statusInactive,
                    ]}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Filtros de Status */}
      <View style={styles.filterBar}>
        <TouchableOpacity
          style={[
            styles.filterChip,
            statusFilter === 'todos' && styles.filterChipActive,
          ]}
          onPress={() => handleStatusFilter('todos')}
        >
          <Text
            style={[
              styles.filterChipText,
              statusFilter === 'todos' && styles.filterChipTextActive,
            ]}
          >
            Todos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterChip,
            statusFilter === 'em trânsito' && styles.filterChipActive,
          ]}
          onPress={() => handleStatusFilter('em trânsito')}
        >
          <Text
            style={[
              styles.filterChipText,
              statusFilter === 'em trânsito' && styles.filterChipTextActive,
            ]}
          >
            Em Trânsito
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterChip,
            statusFilter === 'parado' && styles.filterChipActive,
          ]}
          onPress={() => handleStatusFilter('parado')}
        >
          <Text
            style={[
              styles.filterChipText,
              statusFilter === 'parado' && styles.filterChipTextActive,
            ]}
          >
            Parado
          </Text>
        </TouchableOpacity>
      </View>

      {/* Controles de Zoom - Lado Direito */}
      <View style={styles.zoomControlsContainer}>
        <TouchableOpacity
          style={styles.zoomButton}
          onPress={() => handleZoom(true)}
        >
          <Text style={styles.zoomButtonText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.zoomButton}
          onPress={() => handleZoom(false)}
        >
          <Text style={styles.zoomButtonText}>−</Text>
        </TouchableOpacity>
      </View>

      {/* Botão de Localização Atual */}
      <TouchableOpacity
        style={styles.centerButton}
        onPress={handleCenterMap}
      >
        <Text style={styles.centerButtonIcon}>📍</Text>
      </TouchableOpacity>

      {/* Bottom Sheet - Informações do Ônibus Selecionado */}
      {selectedBus && (
        <View style={styles.bottomSheet}>
          <View style={styles.bottomSheetHandle} />
          
          <View style={styles.bottomSheetHeader}>
            <View style={styles.bottomSheetTitle}>
              <Text style={styles.bottomSheetBusName}>{selectedBus.name}</Text>
              <View
                style={[
                  styles.statusBadgeSmall,
                  selectedBus.status === 'em trânsito'
                    ? styles.statusBadgeActive
                    : styles.statusBadgeInactive,
                ]}
              >
                <Text style={styles.statusBadgeText}>
                  {selectedBus.status === 'em trânsito' ? '▶' : '⏸'}
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => setSelectedBus(null)}>
              <Text style={styles.closeIconLarge}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.bottomSheetRoute}>{selectedBus.route}</Text>

          <View style={styles.bottomSheetContent}>
            <View style={styles.infoGrid}>
              <View style={styles.infoGridItem}>
                <Text style={styles.gridLabel}>Motorista</Text>
                <Text style={styles.gridValue}>{selectedBus.driver}</Text>
              </View>
              <View style={styles.infoGridItem}>
                <Text style={styles.gridLabel}>Passageiros</Text>
                <Text style={styles.gridValue}>
                  {selectedBus.currentPassengers}/{selectedBus.capacity}
                </Text>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressBarBackground}>
                <View
                  style={[
                    styles.progressBar,
                    {
                      width: `${(selectedBus.currentPassengers / selectedBus.capacity) * 100}%`,
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>
                {Math.round(
                  (selectedBus.currentPassengers / selectedBus.capacity) * 100
                )}
                % cheio
              </Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  setSelectedBus(null);
                  navigation.navigate('BusDetail', { busId: selectedBus.id });
                }}
              >
                <Text style={styles.actionButtonIcon}>📋</Text>
                <Text style={styles.actionButtonText}>Detalhes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  // Ação de rota/navegação
                  Alert.alert('Rota', 'Abrindo rota para ' + selectedBus.name);
                }}
              >
                <Text style={styles.actionButtonIcon}>🧭</Text>
                <Text style={styles.actionButtonText}>Rota</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  // Ação de compartilhamento
                  Alert.alert('Compartilhar', 'Localização compartilhada');
                }}
              >
                <Text style={styles.actionButtonIcon}>📤</Text>
                <Text style={styles.actionButtonText}>Compartilhar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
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
  
  // ========== MARKER STYLES ==========
  markerContainer: {
    backgroundColor: '#0066cc',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 8,
  },
  markerContainerSelected: {
    backgroundColor: '#FF6B6B',
    borderColor: '#fff',
    borderWidth: 4,
  },
  markerMoving: {
    backgroundColor: '#FFD700',
  },
  markerStopped: {
    backgroundColor: '#0066cc',
  },
  markerText: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#fff',
  },
  markerPulse: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFD700',
    top: -4,
    right: -4,
  },

  // ========== SEARCH BAR STYLES ==========
  searchContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    zIndex: 100,
  },
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 15,
    color: '#333',
  },
  clearButton: {
    fontSize: 20,
    color: '#999',
    paddingHorizontal: 8,
  },

  // ========== SEARCH RESULTS ==========
  searchResults: {
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resultIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resultIcon: {
    fontSize: 20,
  },
  resultContent: {
    flex: 1,
  },
  resultName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  resultRoute: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  resultDriver: {
    fontSize: 11,
    color: '#999',
  },
  resultStatus: {
    marginLeft: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: '#FFD700',
  },
  statusInactive: {
    backgroundColor: '#0066cc',
  },

  // ========== FILTER BAR STYLES ==========
  filterBar: {
    position: 'absolute',
    top: 70,
    left: 0,
    right: 0,
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: 'transparent',
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  filterChipActive: {
    backgroundColor: '#0066cc',
    borderColor: '#0066cc',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  filterChipTextActive: {
    color: '#fff',
  },

  // ========== ZOOM CONTROLS ==========
  zoomControlsContainer: {
    position: 'absolute',
    bottom: 160,
    right: 12,
  },
  zoomButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  zoomButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066cc',
  },

  // ========== CENTER BUTTON ==========
  centerButton: {
    position: 'absolute',
    bottom: 102,
    right: 12,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  centerButtonIcon: {
    fontSize: 24,
  },

  // ========== BOTTOM SHEET STYLES ==========
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    paddingBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 10,
    maxHeight: '60%',
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ddd',
    alignSelf: 'center',
    marginBottom: 12,
  },
  bottomSheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bottomSheetTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  bottomSheetBusName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadgeActive: {
    backgroundColor: '#FFD700',
  },
  statusBadgeInactive: {
    backgroundColor: '#0066cc',
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeIconLarge: {
    fontSize: 24,
    color: '#999',
    fontWeight: 'bold',
  },
  bottomSheetRoute: {
    fontSize: 13,
    color: '#666',
    marginBottom: 14,
  },
  bottomSheetContent: {
    marginTop: 12,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  infoGridItem: {
    flex: 1,
  },
  gridLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  gridValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0066cc',
  },
  progressContainer: {
    marginBottom: 14,
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#0066cc',
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  actionButtonIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  actionButtonText: {
    fontSize: 11,
    color: '#666',
    fontWeight: '600',
  },
});

export default MapScreen;
