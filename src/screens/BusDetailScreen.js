import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';
import busService from '../services/busService';

export const BusDetailScreen = ({ route }) => {
  const { busId } = route.params;
  const [bus, setBus] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bus = busService.getBusById(busId);
    if (bus) {
      setBus(bus);
      const hist = busService.getBusLocationHistory(busId);
      setHistory(hist);
    }
    setLoading(false);

    // Atualizar a cada 5 segundos
    const interval = setInterval(() => {
      const updatedBus = busService.getBusById(busId);
      if (updatedBus) {
        setBus(updatedBus);
        const updatedHistory = busService.getBusLocationHistory(busId);
        setHistory(updatedHistory);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [busId]);

  const handleCall = () => {
    if (bus && bus.phone) {
      Linking.openURL(`tel:${bus.phone}`).catch(() => {
        Alert.alert('Erro', 'Não foi possível fazer a chamada');
      });
    }
  };

  const handleWhatsApp = () => {
    if (bus && bus.phone) {
      const phoneNumber = bus.phone.replace(/\D/g, '');
      const url = `https://wa.me/55${phoneNumber}`;
      Linking.openURL(url).catch(() => {
        Alert.alert('Erro', 'WhatsApp não está instalado ou não pôde ser aberto');
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  if (!bus) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Ônibus não encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header com informações principais */}
      <View style={styles.headerContainer}>
        <Text style={styles.busName}>{bus.name}</Text>
        <View style={styles.statusContainer}>
          <View
            style={[
              styles.statusIndicator,
              bus.status === 'em trânsito'
                ? styles.statusActive
                : styles.statusInactive,
            ]}
          />
          <Text
            style={[
              styles.statusText,
              bus.status === 'em trânsito'
                ? styles.statusTextActive
                : styles.statusTextInactive,
            ]}
          >
            {bus.status.toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Informações do motorista */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informações do Motorista</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nome:</Text>
            <Text style={styles.infoValue}>{bus.driver}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Telefone:</Text>
            <Text style={styles.infoValue}>{bus.phone}</Text>
          </View>
        </View>

        {/* Botões de contato */}
        <View style={styles.contactContainer}>
          <TouchableOpacity
            style={[styles.contactButton, styles.callButton]}
            onPress={handleCall}
          >
            <Text style={styles.contactButtonText}>📞 Ligar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.contactButton, styles.whatsappButton]}
            onPress={handleWhatsApp}
          >
            <Text style={styles.contactButtonText}>💬 WhatsApp</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Rota e localização */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rota e Localização</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Rota:</Text>
            <Text style={styles.infoValue}>{bus.route}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Latitude:</Text>
            <Text style={styles.infoValue}>
              {bus.coordinates.latitude.toFixed(6)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Longitude:</Text>
            <Text style={styles.infoValue}>
              {bus.coordinates.longitude.toFixed(6)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Última atualização:</Text>
            <Text style={styles.infoValue}>
              {new Date(bus.lastUpdate).toLocaleTimeString('pt-BR')}
            </Text>
          </View>
        </View>
      </View>

      {/* Capacidade e passageiros */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Capacidade</Text>
        <View style={styles.infoCard}>
          <View style={styles.capacityContainer}>
            <View>
              <Text style={styles.capacityLabel}>Passageiros</Text>
              <Text style={styles.capacityValue}>{bus.currentPassengers}</Text>
            </View>
            <Text style={styles.capacitySeparator}>/</Text>
            <View>
              <Text style={styles.capacityLabel}>Capacidade Total</Text>
              <Text style={styles.capacityValue}>{bus.capacity}</Text>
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
            <Text style={styles.progressPercentage}>
              {Math.round((bus.currentPassengers / bus.capacity) * 100)}%
            </Text>
          </View>
        </View>
      </View>

      {/* Histórico de localização */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Histórico de Localização ({history.length} pontos)
        </Text>
        {history.length === 0 ? (
          <Text style={styles.emptyHistoryText}>Sem história disponível</Text>
        ) : (
          <View style={styles.historyContainer}>
            {history.slice().reverse().map((point, index) => (
              <View key={index} style={styles.historyItem}>
                <Text style={styles.historyTime}>
                  {new Date(point.timestamp).toLocaleTimeString('pt-BR')}
                </Text>
                <Text style={styles.historyCoords}>
                  {point.latitude.toFixed(6)}, {point.longitude.toFixed(6)}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerContainer: {
    backgroundColor: '#0066cc',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  busName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusActive: {
    backgroundColor: '#4CAF50',
  },
  statusInactive: {
    backgroundColor: '#FF9800',
  },
  statusText: {
    fontWeight: '600',
    fontSize: 12,
  },
  statusTextActive: {
    color: '#fff',
  },
  statusTextInactive: {
    color: '#fff',
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
    marginLeft: 10,
  },
  contactContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  contactButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  callButton: {
    backgroundColor: '#0066cc',
  },
  whatsappButton: {
    backgroundColor: '#25D366',
  },
  contactButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  capacityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  capacityLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  capacityValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066cc',
  },
  capacitySeparator: {
    fontSize: 20,
    color: '#ddd',
    marginHorizontal: 8,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressBarBackground: {
    flex: 1,
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#0066cc',
  },
  progressPercentage: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
    minWidth: 35,
    textAlign: 'right',
  },
  historyContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  historyItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  historyTime: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0066cc',
    marginBottom: 4,
  },
  historyCoords: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'monospace',
  },
  emptyHistoryText: {
    textAlign: 'center',
    color: '#999',
    paddingVertical: 20,
  },
  errorText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 40,
  },
});

export default BusDetailScreen;
