import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from 'react-native';
import busService from '../services/busService';

export const ListScreen = ({ navigation }) => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('todos');

  useEffect(() => {
    // Carregar ônibus iniciais
    updateBusesList('todos');
    setLoading(false);

    // Iniciar atualizações em tempo real
    busService.startRealtimeUpdates((updatedBuses) => {
      if (filter === 'todos') {
        setBuses([...updatedBuses]);
      } else {
        setBuses(updatedBuses.filter(bus => bus.status === filter));
      }
    });

    return () => {
      busService.stopRealtimeUpdates();
    };
  }, []);

  const updateBusesList = (filterType) => {
    setFilter(filterType);
    if (filterType === 'todos') {
      setBuses(busService.getAllBuses());
    } else {
      setBuses(busService.getBusesByStatus(filterType));
    }
  };

  const handleBusPress = (busId) => {
    navigation.navigate('BusDetail', { busId });
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Filtros */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            filter === 'todos' && styles.filterButtonActive,
          ]}
          onPress={() => updateBusesList('todos')}
        >
          <Text
            style={[
              styles.filterText,
              filter === 'todos' && styles.filterTextActive,
            ]}
          >
            Todos ({busService.getAllBuses().length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            filter === 'em trânsito' && styles.filterButtonActive,
          ]}
          onPress={() => updateBusesList('em trânsito')}
        >
          <Text
            style={[
              styles.filterText,
              filter === 'em trânsito' && styles.filterTextActive,
            ]}
          >
            Em Trânsito ({busService.getBusesByStatus('em trânsito').length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            filter === 'parado' && styles.filterButtonActive,
          ]}
          onPress={() => updateBusesList('parado')}
        >
          <Text
            style={[
              styles.filterText,
              filter === 'parado' && styles.filterTextActive,
            ]}
          >
            Parado ({busService.getBusesByStatus('parado').length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista de ônibus */}
      <ScrollView style={styles.listContainer}>
        {buses.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhum ônibus encontrado</Text>
          </View>
        ) : (
          buses.map(bus => (
            <TouchableOpacity
              key={bus.id}
              style={styles.busCard}
              onPress={() => handleBusPress(bus.id)}
            >
              <View style={styles.busCardHeader}>
                <View style={styles.busNameContainer}>
                  <Text style={styles.busId}>{bus.id}</Text>
                  <Text style={styles.busName}>{bus.name}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    bus.status === 'em trânsito'
                      ? styles.statusBadgeMoving
                      : styles.statusBadgeStopped,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBadgeText,
                      bus.status === 'em trânsito'
                        ? styles.statusTextMoving
                        : styles.statusTextStopped,
                    ]}
                  >
                    {bus.status === 'em trânsito' ? '▶' : '⏸'}
                  </Text>
                </View>
              </View>

              <Text style={styles.busRoute}>{bus.route}</Text>

              <View style={styles.busDetailsContainer}>
                <View style={styles.busDetail}>
                  <Text style={styles.detailLabel}>Motorista:</Text>
                  <Text style={styles.detailValue}>{bus.driver}</Text>
                </View>
                <View style={styles.busDetail}>
                  <Text style={styles.detailLabel}>Passageiros:</Text>
                  <Text style={styles.detailValue}>
                    {bus.currentPassengers}/{bus.capacity}
                  </Text>
                </View>
              </View>

              <View style={styles.progressBarContainer}>
                <View style={styles.progressBarBackground}>
                  <View
                    style={[
                      styles.progressBar,
                      {
                        width: `${(bus.currentPassengers / bus.capacity) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>
                  {Math.round((bus.currentPassengers / bus.capacity) * 100)}%
                </Text>
              </View>

              <View style={styles.footerContainer}>
                <Text style={styles.footerText}>
                  Atualizado:{' '}
                  {new Date(bus.lastUpdate).toLocaleTimeString('pt-BR')}
                </Text>
                <Text style={styles.footerLink}>Ver Detalhes →</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterButton: {
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filterButtonActive: {
    backgroundColor: '#0066cc',
    borderColor: '#0066cc',
  },
  filterText: {
    fontSize: 11,
    textAlign: 'center',
    color: '#666',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
  busCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  busCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  busNameContainer: {
    flex: 1,
  },
  busId: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  busName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 2,
  },
  statusBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadgeMoving: {
    backgroundColor: '#FFD700',
  },
  statusBadgeStopped: {
    backgroundColor: '#0066cc',
  },
  statusBadgeText: {
    fontSize: 16,
  },
  statusTextMoving: {
    color: '#333',
  },
  statusTextStopped: {
    color: '#fff',
  },
  busRoute: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  busDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  busDetail: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginRight: 8,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#0066cc',
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    width: 40,
    textAlign: 'right',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
  },
  footerText: {
    fontSize: 11,
    color: '#999',
  },
  footerLink: {
    fontSize: 12,
    color: '#0066cc',
    fontWeight: '600',
  },
});

export default ListScreen;
