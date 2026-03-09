// Mock data - Dados simulados de ônibus escolares em Almirante Tamandaré
export const BUSES = [
  {
    id: '001',
    name: 'Ônibus Amarelo 1',
    driver: 'João Silva',
    phone: '(41) 98765-4321',
    route: 'Centro → Colégio da Cruz',
    status: 'em trânsito',
    capacity: 45,
    currentPassengers: 32,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.4168,
      longitude: -49.0639,
    },
    history: [
      { latitude: -25.4168, longitude: -49.0639, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.4170, longitude: -49.0640, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.4172, longitude: -49.0638, timestamp: new Date(Date.now() - 900000) },
    ],
  },
  {
    id: '002',
    name: 'Ônibus Amarelo 2',
    driver: 'Maria Santos',
    phone: '(41) 98765-4322',
    route: 'Vila → Escola Municipal',
    status: 'parado',
    capacity: 45,
    currentPassengers: 28,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.4200,
      longitude: -49.0700,
    },
    history: [
      { latitude: -25.4200, longitude: -49.0700, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.4198, longitude: -49.0698, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.4195, longitude: -49.0695, timestamp: new Date(Date.now() - 900000) },
    ],
  },
  {
    id: '003',
    name: 'Ônibus Amarelo 3',
    driver: 'Carlos Oliveira',
    phone: '(41) 98765-4323',
    route: 'Bairro Alto → Escola Técnica',
    status: 'em trânsito',
    capacity: 50,
    currentPassengers: 42,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.4150,
      longitude: -49.0620,
    },
    history: [
      { latitude: -25.4150, longitude: -49.0620, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.4148, longitude: -49.0618, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.4145, longitude: -49.0615, timestamp: new Date(Date.now() - 900000) },
    ],
  },
  {
    id: '004',
    name: 'Ônibus Azul 1',
    driver: 'Ana Costa',
    phone: '(41) 98765-4324',
    route: 'Periferia → Centro Educativo',
    status: 'em trânsito',
    capacity: 40,
    currentPassengers: 35,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.4180,
      longitude: -49.0680,
    },
    history: [
      { latitude: -25.4180, longitude: -49.0680, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.4182, longitude: -49.0682, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.4185, longitude: -49.0685, timestamp: new Date(Date.now() - 900000) },
    ],
  },
];

export const ROUTES = [
  {
    id: 'r001',
    name: 'Centro → Colégio da Cruz',
    stops: [
      { name: 'Ponto Central', coordinates: { latitude: -25.4180, longitude: -49.0670 } },
      { name: 'Rua Principal', coordinates: { latitude: -25.4175, longitude: -49.0675 } },
      { name: 'Colégio da Cruz', coordinates: { latitude: -25.4160, longitude: -49.0650 } },
    ],
    estimatedDuration: '30 min',
    distance: '12 km',
  },
  {
    id: 'r002',
    name: 'Vila → Escola Municipal',
    stops: [
      { name: 'Vila Início', coordinates: { latitude: -25.4200, longitude: -49.0700 } },
      { name: 'Avenida Central', coordinates: { latitude: -25.4210, longitude: -49.0710 } },
      { name: 'Escola Municipal', coordinates: { latitude: -25.4220, longitude: -49.0720 } },
    ],
    estimatedDuration: '25 min',
    distance: '10 km',
  },
  {
    id: 'r003',
    name: 'Bairro Alto → Escola Técnica',
    stops: [
      { name: 'Bairro Alto', coordinates: { latitude: -25.4150, longitude: -49.0620 } },
      { name: 'Rua do Comércio', coordinates: { latitude: -25.4140, longitude: -49.0610 } },
      { name: 'Escola Técnica', coordinates: { latitude: -25.4130, longitude: -49.0600 } },
    ],
    estimatedDuration: '35 min',
    distance: '15 km',
  },
  {
    id: 'r004',
    name: 'Periferia → Centro Educativo',
    stops: [
      { name: 'Periferia', coordinates: { latitude: -25.4180, longitude: -49.0680 } },
      { name: 'Rua Lateral', coordinates: { latitude: -25.4190, longitude: -49.0690 } },
      { name: 'Centro Educativo', coordinates: { latitude: -25.4200, longitude: -49.0700 } },
    ],
    estimatedDuration: '28 min',
    distance: '11 km',
  },
];

export const NOTIFICATIONS = [
  {
    id: 1,
    title: 'Ônibus chegando',
    message: 'Ônibus Amarelo 1 chegará em 5 minutos',
    busId: '001',
    timestamp: new Date(),
    read: false,
  },
  {
    id: 2,
    title: 'Atraso na rota',
    message: 'Ônibus Azul 1 atrasado 10 minutos devido ao trânsito',
    busId: '004',
    timestamp: new Date(Date.now() - 600000),
    read: false,
  },
  {
    id: 3,
    title: 'Ônibus chegou',
    message: 'Ônibus Amarelo 2 chegou ao destino',
    busId: '002',
    timestamp: new Date(Date.now() - 1800000),
    read: true,
  },
];

// Função para simular atualização de localização em tempo real
export const updateBusLocation = (busId) => {
  const bus = BUSES.find(b => b.id === busId);
  if (bus) {
    // Simular movimento leve aleatório
    const delta = 0.0002;
    bus.coordinates.latitude += (Math.random() - 0.5) * delta;
    bus.coordinates.longitude += (Math.random() - 0.5) * delta;
    bus.lastUpdate = new Date();
    
    // Adicionar ao histórico
    bus.history.push({
      latitude: bus.coordinates.latitude,
      longitude: bus.coordinates.longitude,
      timestamp: new Date(),
    });
    
    // Manter apenas últimas 20 posições
    if (bus.history.length > 20) {
      bus.history.shift();
    }
  }
};
