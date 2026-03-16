# 🚌 Escola.buss - Rastreamento de Ônibus Escolares em Tempo Real

Um aplicativo web moderno que oferece rastreamento em tempo real de ônibus escolares em Almirante Tamandaré, com **sistema completo de autenticação**.

## 🎯 Funcionalidades

- ✅ **Sistema de Login** - Autenticação com Google, Facebook ou Email
- ✅ **Menu de Usuário** - Perfil, configurações e opções de conta
- ✅ **Mapa em Tempo Real** - Visualize a localização de todos os ônibus escolares em tempo real
- ✅ **Lista de Ônibus** - Veja todos os ônibus com filtros por status (Em Trânsito, Parado)
- ✅ **Detalhes do Ônibus** - Informações: motorista, rota, capacidade, contato
- ✅ **Histórico de Localização** - Rastreie o caminho percorrido por cada ônibus
- ✅ **Sistema de Notificações** - Receba alertas de atrasos e chegadas
- ✅ **Busca e Filtros** - Procure ônibus por ID, nome, motorista ou rota
- ✅ **Dados Simulados** - Movimento realista dos ônibus a cada 5 segundos

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos com Grid, Flexbox e animações
- **JavaScript Vanilla** - Sem dependências externas
- **Leaflet.js** - Integração de mapas interativos
- **OpenStreetMap** - Dados de mapa em tempo real
- **localStorage** - Persistência de sessão de autenticação

## 📁 Estrutura do Projeto

```
Escola.buss/
├── login.html              # Tela de login (entry point)
├── login.css              # Estilos da tela de login
├── login.js               # Lógica de autenticação
├── index.html             # Página principal (protegida)
├── styles.css             # Estilos da aplicação
├── script.js              # Lógica da aplicação
├── data.js                # Dados simulados
├── LOGIN_SISTEMA.md       # Documentação do sistema de login
└── README.md              # Este arquivo
```

## 🚀 Como Começar

### Instalação
1. Clone ou baixe o repositório
2. Abra `login.html` em um servidor web local

### Servidor Local (Necessário para Leaflet funcionar)

```bash
# Python 3
python3 -m http.server 8000

# Ou Node.js (com http-server instalado)
http-server -p 8000

# Ou com Live Server no VS Code
# Clique com botão direito em login.html → "Open with Live Server"
```

Acesse: `http://localhost:8000/login.html`

## 🔐 Credenciais de Teste

| Email | Senha | Perfil |
|-------|-------|--------|
| admin@escolas.buss | admin123 | Administrador |
| teacher@escolas.buss | teacher123 | Professor |
| parent@escolas.buss | parent123 | Responsável |

Ou use:
- 🔵 **Google Login** (simula login)
- 👍 **Facebook Login** (simula login)
- 📝 **Criar Nova Conta** (registrar novo usuário)

## 📖 Documentação Detalhada

Veja [LOGIN_SISTEMA.md](LOGIN_SISTEMA.md) para documentação completa sobre:
- Fluxo de autenticação
- Integração futura com OAuth real
- Troubleshooting
- Melhorias planejadas

### Instalação

1. Clone ou navegue até o diretório do projeto:
```bash
cd /workspaces/Escola.buss
```

2. Instale as dependências:
```bash
npm install
```

### Executar o Aplicativo

#### No Simulador iOS (macOS apenas):
```bash
npm run ios
```

#### No Simulador Android:
```bash
npm run android
```

#### Via Expo Go (Smartphone):
```bash
npm start
```
Depois escaneie o código QR com o Expo Go no seu smartphone

#### Na Web (para testes):
```bash
npm run web
```

## 📱 Telas do Aplicativo

### 🗺️ Mapa
- Visualização interativa de todos os ônibus
- Clique nos marcadores para ver detalhes
- Clique no mapa para encontrar o ônibus mais próximo
- Histórico de localização mostrado como linha tracejada
- Legenda com status do ônibus

### 📋 Lista
- Todos os ônibus com cards bonitos
- Filtros por status (Todos, Em Trânsito, Parado)
- Informações resumidas: motorista, capacidade, passageiros
- Barra de progresso de capacidade
- Toque em um card para ver detalhes completos

### 🔍 Detalhes
- Informações completas do ônibus
- Dados do motorista e contato direto
- Botões para ligar ou enviar WhatsApp
- Coordenadas GPS precisas
- Histórico detalhado de localização
- Indicador visual de capacidade

### 🔔 Notificações
- Notificações de chegada de ônibus
- Alertas de atraso
- Marcar como lida individualmente
- Limpar todas as notificações

## 📊 Dados Simulados

O aplicativo usa dados realistas de ônibus escolares:

```javascript
BUSES: [
  {
    id: '001',
    name: 'Ônibus Amarelo 1',
    driver: 'João Silva',
    route: 'Centro → Colégio da Cruz',
    status: 'em trânsito',
    capacity: 45,
    currentPassengers: 32,
    // Coordenadas em Almirante Tamandaré, PR
  }
  // ... mais ônibus
]
```

A localização é atualizada a cada 5 segundos com pequenas variações realistas.

## 🔧 Funcionalidades Principais

### Rastreamento em Tempo Real
- Atualização automática a cada 5 segundos
- Movimento suave e realista dos ônibus
- Histórico das últimas 20 posições

### Cálculo de Distância
- Fórmula Haversine para distância em km
- Busca automática do ônibus mais próximo

### Navegação Intuitiva
- Navegação por abas (Mapa, Lista, Notificações)
- Stacks de navegação para detalhes
- Transições suaves entre telas

## 📝 Configurações de Permissões

### iOS
- `NSLocationWhenInUseUsageDescription` - Acesso à localização do usuário

### Android
- `ACCESS_FINE_LOCATION` - Localização precisa
- `ACCESS_COARSE_LOCATION` - Localização aproximada
- `POST_NOTIFICATIONS` - Envio de notificações

## 🎨 Design e UX

- **Cores Principais**: Azul (#0066cc) para ações primárias, Amarelo (#FFD700) para status de movimento
- **Componentes**: Cards com sombra, abas navegáveis, modal de informações
- **Responsividade**: Adaptado para diversos tamanhos de tela
- **Ícones**: Ionicons da Expo

## 🔮 Futuras Melhorias

- [ ] Integração com API real de GPS dos ônibus
- [ ] Autenticação de usuários
- [ ] Salvar ônibus favoritos
- [ ] Previsão de chegada
- [ ] Chat com motorista
- [ ] Histórico de viagens do usuário
- [ ] Dark mode
- [ ] Múltiplos idiomas

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique se o Node.js e Expo estão atualizados
2. Delete `node_modules` e `package-lock.json`, depois reinstale
3. Limpe o cache: `expo start -c`

## 📄 Licença

Este projeto é fornecido como exemplo para fins educacionais.

---

**Desenvolvido com ❤️ usando React Native e Expo**

*Almirante Tamandaré, Paraná - 2026*