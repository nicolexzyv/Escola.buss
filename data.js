// Dados simulados de ônibus escolares - CENTRO DE ALMIRANTE TAMANDARÉ, PR
// Coordenadas reais focadas no centro histórico/comercial
const BUSES = [
  {
    id: '001',
    name: 'Ônibus Amarelo 1',
    driver: 'João Silva',
    phone: '(41) 98765-4321',
    email: 'joao.silva@escolas.buss',
    route: 'Praça Central → CMEI Vila Ipê',
    status: 'em trânsito',
    capacity: 45,
    currentPassengers: 32,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.3638,
      longitude: -49.3447,
    },
    history: [
      { latitude: -25.3638, longitude: -49.3447, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.3640, longitude: -49.3450, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.3635, longitude: -49.3445, timestamp: new Date(Date.now() - 900000) },
    ],
  },
  {
    id: '002',
    name: 'Ônibus Amarelo 2',
    driver: 'Maria Santos',
    phone: '(41) 98765-4322',
    email: 'maria.santos@escolas.buss',
    route: 'Rua Getúlio Vargas → Escola Municipal Prof. Haroldo',
    status: 'parado',
    capacity: 45,
    currentPassengers: 28,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.3645,
      longitude: -49.3455,
    },
    history: [
      { latitude: -25.3645, longitude: -49.3455, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.3643, longitude: -49.3453, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.3640, longitude: -49.3450, timestamp: new Date(Date.now() - 900000) },
    ],
  },
  {
    id: '003',
    name: 'Ônibus Amarelo 3',
    driver: 'Carlos Oliveira',
    phone: '(41) 98765-4323',
    email: 'carlos.oliveira@escolas.buss',
    route: 'Centro → Colégio Estadual Almirante Tamandaré',
    status: 'em trânsito',
    capacity: 50,
    currentPassengers: 42,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.3630,
      longitude: -49.3440,
    },
    history: [
      { latitude: -25.3630, longitude: -49.3440, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.3628, longitude: -49.3438, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.3625, longitude: -49.3435, timestamp: new Date(Date.now() - 900000) },
    ],
  },
  {
    id: '004',
    name: 'Ônibus Azul 1',
    driver: 'Ana Costa',
    phone: '(41) 98765-4324',
    email: 'ana.costa@escolas.buss',
    route: 'Rua Dr. Presgrave → Centro de Educação Infantil Mundo',
    status: 'em trânsito',
    capacity: 40,
    currentPassengers: 35,
    lastUpdate: new Date(),
    coordinates: {
      latitude: -25.3650,
      longitude: -49.3460,
    },
    history: [
      { latitude: -25.3650, longitude: -49.3460, timestamp: new Date(Date.now() - 300000) },
      { latitude: -25.3652, longitude: -49.3462, timestamp: new Date(Date.now() - 600000) },
      { latitude: -25.3655, longitude: -49.3465, timestamp: new Date(Date.now() - 900000) },
    ],
  },
];

const ROUTES = [
  {
    id: 'r001',
    name: 'Praça Central → CMEI Vila Ipê',
    stops: [
      { name: 'Praça Central (Prefeitura)', coordinates: { latitude: -25.3638, longitude: -49.3447 } },
      { name: 'Rua Getúlio Vargas', coordinates: { latitude: -25.3640, longitude: -49.3450 } },
      { name: 'CMEI Vila Ipê', coordinates: { latitude: -25.3635, longitude: -49.3445 } },
    ],
    estimatedDuration: '15 min',
    distance: '3.2 km',
  },
  {
    id: 'r002',
    name: 'Rua Getúlio Vargas → Escola Municipal',
    stops: [
      { name: 'Centro Comercial', coordinates: { latitude: -25.3645, longitude: -49.3455 } },
      { name: 'Avenida Getúlio Vargas', coordinates: { latitude: -25.3643, longitude: -49.3453 } },
      { name: 'Escola Municipal Prof. Haroldo', coordinates: { latitude: -25.3640, longitude: -49.3450 } },
    ],
    estimatedDuration: '12 min',
    distance: '2.5 km',
  },
  {
    id: 'r003',
    name: 'Centro → Colégio Estadual',
    stops: [
      { name: 'Centro Histórico', coordinates: { latitude: -25.3630, longitude: -49.3440 } },
      { name: 'Rua do Comércio', coordinates: { latitude: -25.3628, longitude: -49.3438 } },
      { name: 'Colégio Estadual Almirante Tamandaré', coordinates: { latitude: -25.3625, longitude: -49.3435 } },
    ],
    estimatedDuration: '18 min',
    distance: '4.1 km',
  },
  {
    id: 'r004',
    name: 'Rua Dr. Presgrave → Centro de Educação Infantil',
    stops: [
      { name: 'Rua Dr. Presgrave', coordinates: { latitude: -25.3650, longitude: -49.3460 } },
      { name: 'Bairro próximo', coordinates: { latitude: -25.3652, longitude: -49.3462 } },
      { name: 'Centro de Educação Infantil', coordinates: { latitude: -25.3655, longitude: -49.3465 } },
    ],
    estimatedDuration: '14 min',
    distance: '2.8 km',
  },
];

// Escolas e Colégios da Região - ALMIRANTE TAMANDARÉ
const SCHOOLS = [
  {
    id: 'sch001',
    name: 'Colégio Estadual Almirante Tamandaré',
    type: 'Estadual',
    address: 'Rua XV de Novembro, 1000 - Centro',
    coordinates: {
      latitude: -25.3625,
      longitude: -49.3440,
    },
    level: 'Fundamental II e Médio',
    students: 850,
    color: '#FF6B6B',
  },
  {
    id: 'sch002',
    name: 'Escola Municipal Prof. Haroldo de Moraes',
    type: 'Municipal',
    address: 'Rua Getúlio Vargas, 500 - Centro',
    coordinates: {
      latitude: -25.3645,
      longitude: -49.3450,
    },
    level: 'Ciclo I e II',
    students: 650,
    color: '#4ECDC4',
  },
  {
    id: 'sch003',
    name: 'CMEI Vila Ipê',
    type: 'Municipal',
    address: 'Rua Dr. Presgrave, 200 - Vila Ipê',
    coordinates: {
      latitude: -25.3630,
      longitude: -49.3440,
    },
    level: 'Educação Infantil',
    students: 180,
    color: '#FFD700',
  },
  {
    id: 'sch004',
    name: 'Centro de Educação Infantil Sonho Azul',
    type: 'Privado',
    address: 'Avenida Getúlio Vargas, 750 - Centro',
    coordinates: {
      latitude: -25.3655,
      longitude: -49.3465,
    },
    level: 'Educação Infantil',
    students: 120,
    color: '#87CEEB',
  },
  {
    id: 'sch005',
    name: 'Escola Municipal Vila Nova',
    type: 'Municipal',
    address: 'Rua Dom Pedro I, 400 - Vila Nova',
    coordinates: {
      latitude: -25.3620,
      longitude: -49.3460,
    },
    level: 'Ciclo I',
    students: 480,
    color: '#98D8C8',
  },
  {
    id: 'sch006',
    name: 'Instituto Educacional São José',
    type: 'Privado',
    address: 'Rua Padre Manoel, 300 - Centro',
    coordinates: {
      latitude: -25.3640,
      longitude: -49.3435,
    },
    level: 'Infantil ao Médio',
    students: 520,
    color: '#A78BFA',
  },
  {
    id: 'sch007',
    name: 'CMEI Pequeno Príncipe',
    type: 'Municipal',
    address: 'Rua Independência, 150 - Centro',
    coordinates: {
      latitude: -25.3650,
      longitude: -49.3445,
    },
    level: 'Educação Infantil',
    students: 95,
    color: '#FFB6C1',
  },
  {
    id: 'sch008',
    name: 'Biblioteca Pública Municipal',
    type: 'Público',
    address: 'Praça Central, 100 - Centro',
    coordinates: {
      latitude: -25.3635,
      longitude: -49.3448,
    },
    level: 'Suporte Educacional',
    students: 0,
    color: '#DDA0DD',
  },
];

let NOTIFICATIONS = [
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
function updateBusLocation(busId) {
  const bus = BUSES.find(b => b.id === busId);
  if (bus) {
    // Simular movimento leve aleatório
    const delta = 0.0003;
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
}

// Calcular distância entre dois pontos (fórmula Haversine)
function calculateDistance(lat1, lon1, lat2, lon2) {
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
}

// Iniciar atualização em tempo real
function startRealtimeUpdates() {
  setInterval(() => {
    BUSES.forEach(bus => {
      updateBusLocation(bus.id);
    });
  }, 5000);
}
