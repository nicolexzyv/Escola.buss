// Serviço para gerenciar dados de ônibus
import { BUSES, ROUTES, updateBusLocation } from '../data/mockData';

let locationUpdateInterval = null;

export const busService = {
  // Obter todos os ônibus
  getAllBuses: () => {
    return BUSES;
  },

  // Obter ônibus por ID
  getBusById: (busId) => {
    return BUSES.find(bus => bus.id === busId);
  },

  // Obter todas as rotas
  getAllRoutes: () => {
    return ROUTES;
  },

  // Obter rota por ID
  getRouteById: (routeId) => {
    return ROUTES.find(route => route.id === routeId);
  },

  // Obter histórico de localização de um ônibus
  getBusLocationHistory: (busId) => {
    const bus = BUSES.find(b => b.id === busId);
    return bus ? bus.history : [];
  },

  // Iniciar atualização em tempo real
  startRealtimeUpdates: (callback) => {
    if (locationUpdateInterval) {
      clearInterval(locationUpdateInterval);
    }

    // Atualizar localização a cada 5 segundos
    locationUpdateInterval = setInterval(() => {
      BUSES.forEach(bus => {
        updateBusLocation(bus.id);
      });
      callback(BUSES);
    }, 5000);
  },

  // Parar atualização em tempo real
  stopRealtimeUpdates: () => {
    if (locationUpdateInterval) {
      clearInterval(locationUpdateInterval);
      locationUpdateInterval = null;
    }
  },

  // Calcular distância entre dois pontos (fórmula Haversine)
  calculateDistance: (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Raio da Terra em km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(2);
  },

  // Obter ônibus mais próximo de uma localização
  getNearestBus: (userLat, userLon) => {
    if (BUSES.length === 0) return null;

    let nearestBus = BUSES[0];
    let minDistance = busService.calculateDistance(
      userLat,
      userLon,
      nearestBus.coordinates.latitude,
      nearestBus.coordinates.longitude
    );

    for (let i = 1; i < BUSES.length; i++) {
      const distance = busService.calculateDistance(
        userLat,
        userLon,
        BUSES[i].coordinates.latitude,
        BUSES[i].coordinates.longitude
      );
      if (distance < minDistance) {
        minDistance = distance;
        nearestBus = BUSES[i];
      }
    }

    return { bus: nearestBus, distance: minDistance };
  },

  // Filtrar ônibus por status
  getBusesByStatus: (status) => {
    return BUSES.filter(bus => bus.status === status);
  },

  // Adicionar notificação
  addNotification: (notification) => {
    // Implementar lógica de notificação
    console.log('Notificação adicionada:', notification);
  },
};

export default busService;
