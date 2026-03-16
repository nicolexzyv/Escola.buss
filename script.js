// ========================================
// AUTENTICAÇÃO
// ========================================

let currentUser = null;

// Verificar autenticação ao carregar página
function checkUserAuthentication() {
  const storedUser = localStorage.getItem('currentUser');
  
  if (!storedUser) {
    // Usuário não autenticado - redirecionar para login
    window.location.href = 'login.html';
    return false;
  }
  
  currentUser = JSON.parse(storedUser);
  return true;
}

// Logout function
function logoutUser() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

// Exibir informações do usuário
function displayUserInfo() {
  if (currentUser) {
    const userNameElements = document.querySelectorAll('.user-name');
    userNameElements.forEach(el => {
      el.textContent = currentUser.name || 'Usuário';
    });

    const userEmailElements = document.querySelectorAll('.user-email');
    userEmailElements.forEach(el => {
      el.textContent = currentUser.email || '';
    });
  }
}

// ========================================
// VARIÁVEIS GLOBAIS E ESTADO
// ========================================

let map = null;
let currentSelectedBus = null;
let currentStatusFilter = 'todos';
let allMarkers = [];

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Verificar autenticação antes de tudo
  if (!checkUserAuthentication()) {
    return;
  }

  initializeMap();
  initializeEventListeners();
  renderBusesList();
  renderNotifications();
  startRealtimeUpdates();
  updateBusMarkers();
  displayUserInfo();
  addLogoutListener();
});

// ========================================
// MAPA
// ========================================

function initializeMap() {
  // Centro de Almirante Tamandaré - Praça Central
  map = L.map('map').setView([-25.3638, -49.3447], 16);

  // OpenStreetMap
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map);

  // Custom icon para ônibus
  const busIcon = (status) => {
    const color = status === 'em trânsito' ? '#FFD700' : '#0066cc';
    const isMoving = status === 'em trânsito';

    return L.divIcon({
      html: `
        <div style="
          background-color: ${color};
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 3px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          position: relative;
        ">
          🚌
          ${isMoving ? '<span style="position: absolute; width: 12px; height: 12px; background: yellow; border-radius: 50%; top: -6px; right: -6px; border: 2px solid white;"></span>' : ''}
        </div>
      `,
      className: '',
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });
  };

  // Adicionar marcadores dos ônibus
  BUSES.forEach((bus) => {
    const marker = L.marker(
      [bus.coordinates.latitude, bus.coordinates.longitude],
      { icon: busIcon(bus.status) }
    )
      .bindPopup(`<strong>${bus.name}</strong><br>${bus.route}`)
      .on('click', () => selectBus(bus))
      .addTo(map);

    allMarkers.push({ bus, marker });
  });

  // Adicionar marcadores das escolas
  initializeSchoolMarkers(map);

  // Controles de zoom
  document.getElementById('zoomIn').addEventListener('click', () => {
    map.zoomIn();
  });

  document.getElementById('zoomOut').addEventListener('click', () => {
    map.zoomOut();
  });

  document.getElementById('centerMap').addEventListener('click', () => {
    map.setView([-25.3638, -49.3447], 16);
  });
}

// ========================================
// MARCADORES DE ESCOLAS
// ========================================

function initializeSchoolMarkers(map) {
  // Ícone customizado para escolas
  const schoolIcon = (color) => {
    return L.divIcon({
      html: `
        <div style="
          background-color: ${color};
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 3px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3), inset 0 0 0 2px rgba(0,0,0,0.1);
          position: relative;
        ">
          🎓
        </div>
      `,
      className: 'school-marker',
      iconSize: [38, 38],
      iconAnchor: [19, 19],
    });
  };

  // Adicionar marcadores de cada escola
  SCHOOLS.forEach((school) => {
    const schoolMarker = L.marker(
      [school.coordinates.latitude, school.coordinates.longitude],
      { icon: schoolIcon(school.color) }
    )
      .bindPopup(`
        <div style="font-size: 12px; width: 200px;">
          <strong style="color: ${school.color}; font-size: 14px;">${school.name}</strong>
          <p style="margin: 4px 0;">📍 ${school.address}</p>
          <p style="margin: 4px 0;"><strong>Tipo:</strong> ${school.type}</p>
          <p style="margin: 4px 0;"><strong>Nível:</strong> ${school.level}</p>
          <p style="margin: 4px 0;"><strong>Alunos:</strong> ${school.students}</p>
        </div>
      `)
      .addTo(map);
  });
}

function updateBusMarkers() {
  allMarkers.forEach(({ bus, marker }) => {
    // Atualizar posição
    marker.setLatLng([bus.coordinates.latitude, bus.coordinates.longitude]);

    // Atualizar ícone se status mudou
    const busIcon = (status) => {
      const color = status === 'em trânsito' ? '#FFD700' : '#0066cc';
      const isMoving = status === 'em trânsito';

      return L.divIcon({
        html: `
          <div style="
            background-color: ${color};
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 3px solid white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            position: relative;
          ">
            🚌
            ${isMoving ? '<span style="position: absolute; width: 12px; height: 12px; background: yellow; border-radius: 50%; top: -6px; right: -6px; border: 2px solid white;"></span>' : ''}
          </div>
        `,
        className: '',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });
    };

    marker.setIcon(busIcon(bus.status));
  });
}

function selectBus(bus) {
  currentSelectedBus = bus;
  showBusDetails(bus);
}

function showBusDetails(bus) {
  const percentFull = Math.round((bus.currentPassengers / bus.capacity) * 100);

  document.getElementById('sheetBusName').textContent = bus.name;
  document.getElementById('sheetBusRoute').textContent = bus.route;
  document.getElementById('sheetDriver').textContent = bus.driver;
  document.getElementById('sheetPassengers').textContent = `${bus.currentPassengers}/${bus.capacity}`;

  const statusBadge = document.getElementById('sheetStatusBadge');
  statusBadge.textContent = bus.status === 'em trânsito' ? '▶' : '⏸';
  statusBadge.className = `status-badge ${bus.status === 'em trânsito' ? 'active' : 'inactive'}`;

  const progressBar = document.getElementById('sheetProgressBar');
  progressBar.style.width = percentFull + '%';

  document.getElementById('sheetProgressText').textContent = percentFull + '% cheio';

  // Mostrar bottom sheet
  document.getElementById('busBottomSheet').classList.add('visible');

  // Animar mapa para o ônibus
  if (map) {
    map.setView([bus.coordinates.latitude, bus.coordinates.longitude], 15);
  }
}

// ========================================
// LEGENDA DE ESCOLAS
// ========================================

function populateSchoolsLegend() {
  const legendContent = document.getElementById('schoolsListLegend');
  
  if (!legendContent) return;

  legendContent.innerHTML = SCHOOLS.map(school => `
    <div class="legend-item" title="${school.name}">
      <div class="legend-item-color" style="background-color: ${school.color};"></div>
      <div class="legend-item-info">
        <div class="legend-item-name">${school.name}</div>
        <div class="legend-item-type">${school.type}</div>
      </div>
    </div>
  `).join('');

  // Adicionar eventos de clique nos itens da legenda
  const legendItems = legendContent.querySelectorAll('.legend-item');
  legendItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      const school = SCHOOLS[index];
      // Fazer zoom no mapa para a escola
      map.setView([school.coordinates.latitude, school.coordinates.longitude], 17);
      
      // Destacar visualmente
      item.style.backgroundColor = '#e8f4f8';
      setTimeout(() => {
        item.style.backgroundColor = '';
      }, 1000);
    });
  });
}

// ========================================
// PESQUISA E FILTROS
// ========================================

function initializeEventListeners() {
  // Search
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');

  searchInput.addEventListener('input', (e) => {
    const text = e.target.value;
    if (text.length > 0) {
      searchClear.classList.add('visible');
      searchBuses(text);
    } else {
      searchClear.classList.remove('visible');
      document.getElementById('searchResults').classList.remove('visible');
    }
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.classList.remove('visible');
    document.getElementById('searchResults').classList.remove('visible');
  });

  // Filter chips (Mapa)
  const filterChips = document.querySelectorAll('.filter-chip:not(#toggleSchoolsBtn)');
  const toggleSchoolsBtn = document.getElementById('toggleSchoolsBtn');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      currentStatusFilter = chip.dataset.filter;
      filterMapBuses();
    });
  });

  // Toggle Schools Legend
  if (toggleSchoolsBtn) {
    toggleSchoolsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const legend = document.getElementById('schoolsLegend');
      legend.classList.toggle('visible');
      toggleSchoolsBtn.classList.toggle('active');
    });
  }

  // Close schools legend
  const closeLegendBtn = document.getElementById('closeLegend');
  if (closeLegendBtn) {
    closeLegendBtn.addEventListener('click', () => {
      document.getElementById('schoolsLegend').classList.remove('visible');
      toggleSchoolsBtn.classList.remove('active');
    });
  }

  // Populate schools legend
  populateSchoolsLegend();

  // Bottom sheet close
  document.getElementById('closeBusSheet').addEventListener('click', () => {
    document.getElementById('busBottomSheet').classList.remove('visible');
    currentSelectedBus = null;
  });

  // Bottom sheet actions
  document.getElementById('detailsButton').addEventListener('click', () => {
    showBusDetailModal(currentSelectedBus);
  });

  document.getElementById('routeButton').addEventListener('click', () => {
    alert('🧭 Abrindo rota para ' + currentSelectedBus.name);
  });

  document.getElementById('shareButton').addEventListener('click', () => {
    const text = `Veja a localização do ${currentSelectedBus.name} em tempo real: Escola.buss`;
    if (navigator.share) {
      navigator.share({ title: 'Escola.buss', text });
    } else {
      alert('📤 Compartilhado!');
    }
  });

  // List filter buttons
  const listFilterBtns = document.querySelectorAll('.list-filter-btn');
  listFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      listFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentStatusFilter = btn.dataset.filter;
      renderBusesList();
    });
  });

  // Navigation
  const navButtons = document.querySelectorAll('.nav-button');
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      switchTab(tabId);
      navButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Modal
  const modal = document.getElementById('busDetailModal');
  document.querySelector('.modal-close').addEventListener('click', () => {
    modal.classList.remove('visible');
  });
  document.getElementById('modalClose').addEventListener('click', () => {
    modal.classList.remove('visible');
  });

  // Notifications
  document.getElementById('markAllRead').addEventListener('click', markAllNotificationsRead);
  document.getElementById('clearAllNotifications').addEventListener('click', clearAllNotifications);
}

function addLogoutListener() {
  // Procura por botão de logout em qualquer lugar da página
  const logoutButtons = document.querySelectorAll('[data-action="logout"], .logout-btn');
  logoutButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Você tem certeza que deseja fazer logout?')) {
        logoutUser();
      }
    });
  });

  // User menu toggle
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userMenu = document.getElementById('userMenu');

  if (userMenuBtn) {
    userMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userMenu.classList.toggle('visible');
    });
  }

  // Close user menu ao clicar fora
  document.addEventListener('click', (e) => {
    if (userMenu && !userMenu.contains(e.target) && e.target !== userMenuBtn) {
      userMenu.classList.remove('visible');
    }
  });

  // Menu items
  const menuItems = document.querySelectorAll('.user-menu-item');
  menuItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      const action = item.getAttribute('data-action');
      if (action !== 'logout') {
        e.preventDefault();
        userMenu.classList.remove('visible');
        
        if (action === 'profile') {
          alert(`👤 Perfil de ${currentUser?.name || 'Usuário'}\nEmail: ${currentUser?.email || 'N/A'}`);
        } else if (action === 'settings') {
          alert('⚙️  Configurações em desenvolvimento');
        } else if (action === 'help') {
          alert('❓ Ajuda e Suporte\n\nContate: suporte@escolas.buss');
        }
      }
    });
  });
}

function searchBuses(text) {
  const results = BUSES.filter(
    (bus) =>
      bus.name.toLowerCase().includes(text.toLowerCase()) ||
      bus.id.includes(text) ||
      bus.driver.toLowerCase().includes(text.toLowerCase()) ||
      bus.route.toLowerCase().includes(text.toLowerCase())
  );

  const resultsContainer = document.getElementById('searchResults');

  if (results.length === 0) {
    resultsContainer.innerHTML = '<p style="padding: 16px; text-align: center; color: #999;">Nenhum ônibus encontrado</p>';
    resultsContainer.classList.add('visible');
    return;
  }

  resultsContainer.innerHTML = results
    .map(
      (bus) => `
    <div class="search-result-item" onclick="selectBusFromSearch('${bus.id}')">
      <div class="result-icon-container">🚌</div>
      <div class="result-content">
        <div class="result-name">${bus.name}</div>
        <div class="result-route">${bus.route}</div>
        <div class="result-driver">${bus.driver}</div>
      </div>
      <div class="result-status">
        <div class="status-dot ${bus.status === 'em trânsito' ? 'active' : 'inactive'}"></div>
      </div>
    </div>
  `
    )
    .join('');

  resultsContainer.classList.add('visible');
}

function selectBusFromSearch(busId) {
  const bus = BUSES.find((b) => b.id === busId);
  if (bus) {
    selectBus(bus);
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').classList.remove('visible');
    document.getElementById('searchClear').classList.remove('visible');
  }
}

function filterMapBuses() {
  const filteredBuses =
    currentStatusFilter === 'todos' ? BUSES : BUSES.filter((bus) => bus.status === currentStatusFilter);

  // Você pode implementar filtro visual no mapa aqui
  console.log('Filtrados:', filteredBuses);
}

// ========================================
// LISTA DE ÔNIBUS
// ========================================

function renderBusesList() {
  const filteredBuses =
    currentStatusFilter === 'todos' ? BUSES : BUSES.filter((bus) => bus.status === currentStatusFilter);

  const busesList = document.getElementById('busesList');

  busesList.innerHTML = filteredBuses
    .map(
      (bus) => `
    <div class="bus-card" onclick="showBusDetailModal('${bus.id}')">
      <div class="bus-card-header">
        <div class="bus-name-container">
          <div class="bus-id">${bus.id}</div>
          <div class="bus-card-name">${bus.name}</div>
        </div>
        <div class="status-badge-card ${bus.status === 'em trânsito' ? 'moving' : 'stopped'}">
          ${bus.status === 'em trânsito' ? '▶' : '⏸'}
        </div>
      </div>

      <div class="bus-card-route">${bus.route}</div>

      <div class="bus-details-container">
        <div class="bus-detail-item">
          <div class="detail-label">Motorista</div>
          <div class="detail-value">${bus.driver}</div>
        </div>
        <div class="bus-detail-item">
          <div class="detail-label">Passageiros</div>
          <div class="detail-value">${bus.currentPassengers}/${bus.capacity}</div>
        </div>
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${(bus.currentPassengers / bus.capacity) * 100}%"></div>
        </div>
        <div class="progress-percent">${Math.round((bus.currentPassengers / bus.capacity) * 100)}%</div>
      </div>

      <div class="bus-card-footer">
        <span class="footer-text">Atualizado: ${formatTime(bus.lastUpdate)}</span>
        <span class="footer-link">Ver Detalhes →</span>
      </div>
    </div>
  `
    )
    .join('');
}

function showBusDetailModal(busIdOrObj) {
  const busId = typeof busIdOrObj === 'string' ? busIdOrObj : busIdOrObj.id;
  const bus = BUSES.find((b) => b.id === busId);

  if (!bus) return;

  document.getElementById('modalBusName').textContent = bus.name;

  const percentFull = Math.round((bus.currentPassengers / bus.capacity) * 100);

  const historyHTML = bus.history
    .slice()
    .reverse()
    .map(
      (point) => `
    <div style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">
      <div style="font-size: 12px; font-weight: 600; color: #0066cc; margin-bottom: 2px;">
        ${formatTime(new Date(point.timestamp))}
      </div>
      <div style="font-size: 11px; color: #666; font-family: monospace;">
        ${point.latitude.toFixed(6)}, ${point.longitude.toFixed(6)}
      </div>
    </div>
  `
    )
    .join('');

  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <div style="margin-bottom: 16px;">
      <h3 style="margin-bottom: 12px; color: #333;">Informações do Motorista</h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <div>
          <span style="font-size: 11px; color: #999;">Nome</span>
          <div style="font-size: 14px; font-weight: 600; color: #333;">${bus.driver}</div>
        </div>
        <div>
          <span style="font-size: 11px; color: #999;">Contato</span>
          <div style="font-size: 14px; font-weight: 600; color: #333;">${bus.phone}</div>
        </div>
      </div>
    </div>

    <div style="margin-bottom: 16px;">
      <h3 style="margin-bottom: 12px; color: #333;">Rota</h3>
      <div style="background: #f0f7ff; padding: 12px; border-radius: 8px; color: #666;">
        ${bus.route}
      </div>
    </div>

    <div style="margin-bottom: 16px;">
      <h3 style="margin-bottom: 12px; color: #333;">Localização</h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
        <div>
          <span style="font-size: 11px; color: #999;">Latitude</span>
          <div style="font-size: 12px; font-weight: 600; font-family: monospace;">${bus.coordinates.latitude.toFixed(6)}</div>
        </div>
        <div>
          <span style="font-size: 11px; color: #999;">Longitude</span>
          <div style="font-size: 12px; font-weight: 600; font-family: monospace;">${bus.coordinates.longitude.toFixed(6)}</div>
        </div>
      </div>
    </div>

    <div style="margin-bottom: 16px;">
      <h3 style="margin-bottom: 12px; color: #333;">Capacidade</h3>
      <div style="margin-bottom: 8px;">
        <div style="background: #e0e0e0; height: 8px; border-radius: 4px; overflow: hidden;">
          <div style="background: #0066cc; height: 100%; width: ${percentFull}%;"></div>
        </div>
        <div style="margin-top: 6px; text-align: right; font-size: 12px; color: #666;">
          ${bus.currentPassengers}/${bus.capacity} passageiros (${percentFull}%)
        </div>
      </div>
    </div>

    <div>
      <h3 style="margin-bottom: 12px; color: #333;">Histórico de Localização</h3>
      <div style="background: #f5f5f5; padding: 12px; border-radius: 8px; max-height: 200px; overflow-y: auto;">
        ${historyHTML}
      </div>
    </div>
  `;

  document.getElementById('modalContact').onclick = () => {
    alert(`📞 Ligando para ${bus.driver}...`);
  };

  document.getElementById('busDetailModal').classList.add('visible');
}

// ========================================
// NOTIFICAÇÕES
// ========================================

function renderNotifications() {
  const notificationsList = document.getElementById('notificationsList');

  if (NOTIFICATIONS.length === 0) {
    notificationsList.innerHTML =
      '<div style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; text-align: center;"><div style="font-size: 48px; margin-bottom: 16px;">📭</div><div style="color: #999;">Sem notificações</div></div>';
    return;
  }

  notificationsList.innerHTML = NOTIFICATIONS.map(
    (notif) => `
    <div class="notification-card ${notif.read ? '' : 'unread'}">
      <div class="notification-content">
        ${!notif.read ? '<div class="unread-indicator"></div>' : ''}
        <div class="notification-text">
          <div class="notification-title">${notif.title}</div>
          <div class="notification-message">${notif.message}</div>
          <div class="notification-time">${formatTime(new Date(notif.timestamp))}</div>
        </div>
      </div>
      <button class="notification-delete" onclick="deleteNotification(${notif.id})">✕</button>
    </div>
  `
  ).join('');

  updateNotificationBadge();
}

function deleteNotification(id) {
  NOTIFICATIONS = NOTIFICATIONS.filter((n) => n.id !== id);
  renderNotifications();
}

function markAllNotificationsRead() {
  NOTIFICATIONS = NOTIFICATIONS.map((n) => ({ ...n, read: true }));
  renderNotifications();
}

function clearAllNotifications() {
  if (confirm('Deseja excluir todas as notificações?')) {
    NOTIFICATIONS = [];
    renderNotifications();
  }
}

function updateNotificationBadge() {
  const unreadCount = NOTIFICATIONS.filter((n) => !n.read).length;
  const badge = document.getElementById('notificationBadge');
  if (unreadCount > 0) {
    badge.textContent = unreadCount;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

// ========================================
// NAVEGAÇÃO DE ABAS
// ========================================

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach((tab) => {
    tab.classList.remove('active');
  });
  document.getElementById(tabId).classList.add('active');

  // Redimensionar mapa quando ativo
  if (tabId === 'mapTab' && map) {
    setTimeout(() => map.invalidateSize(), 0);
  }
}

// ========================================
// ATUALIZAÇÃO EM TEMPO REAL
// ========================================

function startRealtimeUpdates() {
  setInterval(() => {
    BUSES.forEach((bus) => {
      updateBusLocation(bus.id);
    });
    updateBusMarkers();
    renderBusesList();
    showBusDetails(currentSelectedBus); // Atualizar se um ônibus está selecionado
  }, 5000);
}

// ========================================
// UTILITÁRIOS
// ========================================

function formatTime(date) {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

function formatDate(date) {
  return new Intl.DateTimeFormat('pt-BR').format(date);
}

// Inicializar notificações ao carregar
document.addEventListener('DOMContentLoaded', () => {
  updateNotificationBadge();
});
