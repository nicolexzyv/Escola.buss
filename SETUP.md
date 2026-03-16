# 📚 Guia de Execução - Escola.buss

## Pré-requisitos

- Node.js 16+ 
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`
- Smartphone (iOS ou Android) com Expo Go instalado para testar no dispositivo

## Instalação Rápida

```bash
# 1. Navegue até o diretório do projeto
cd /workspaces/Escola.buss

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

## Opções de Execução

### 📱 Smartphone (Recomendado)
```bash
npm start
```
- Escaneie o código QR com seu dispositivo iOS/Android
- Use o aplicativo Expo Go (gratuito na App Store ou Google Play)

### 🤖 Emulador Android
```bash
npm run android
```
_Requer Android Studio com emulador configurado_

### 🍎 Simulador iOS (macOS apenas)
```bash
npm run ios
```
_Requer Xcode instalado_

### 🌐 Web Browser
```bash
npm run web
```
- Abre em http://localhost:19006

## Estrutura das Telas

### 1️⃣ **Aba Mapa** 🗺️
- Mapa interativo com marcadores de ônibus
- Clique num marcador: vê o detalhe do ônibus
- Clique no mapa: localiza ônibus mais próximo
- Legenda com status do ônibus

### 2️⃣ **Aba Lista** 📋
- Todos os ônibus em cards
- Filtros por status (Todos, Em Trânsito, Parado)
- Barra de progresso de capacidade
- Atualização em tempo real

### 3️⃣ **Aba Detalhes** 🔍
- Acessada ao clicar em um ônibus
- Info do motorista com botões de contato
- Ligar ou enviar WhatsApp
- Histórico de localização
- Coordenadas GPS

### 4️⃣ **Aba Notificações** 🔔
- Alertas de chegada e atraso
- Marcar como lida
- Limpar notificações

## Dados Simulados

Os dados dos ônibus são atualizados a cada **5 segundos** com pequenas variações realistas:

- **4 ônibus** em funcionamento
- **4 rotas** diferentes por Almirante Tamandaré
- **Coordenadas reais** da cidade (PR, Brasil)
- **Historico de movimento** das últimas 20 posições

## Recursos Principais

✅ Rastreamento em tempo real  
✅ Mapa interativo  
✅ Contato direto com motorista  
✅ Histórico de localização  
✅ Sistema de notificações  
✅ Filtros e busca  
✅ UI responsiva  

## Troubleshooting

### Erro ao instalar dependências
```bash
# Limpe o cache da npm
npm cache clean --force

# Delete pasta node_modules
rm -rf node_modules package-lock.json

# Reinstale
npm install
```

### Código QR do Expo não aparece
```bash
# Feche o servidor (Ctrl+C)
# Limpe o cache do Expo
npm start -c

# Ou use:
expo start --clear
```

### Mapa não carrega
- As coordenadas estão hardcoded (não usam API real)
- Se estiver usando Expo Go, o mapa funciona normalmente
- Em máquinas locais, pode ser necessário configurar chaves de Mapbox

## Próximos Passos para Produção

Para usar com dados reais:

1. **Integrar API de GPS real**
   - Conectar com servidor de rastreamento
   - Usar WebSockets para atualização em tempo real

2. **Autenticação de usuários**
   - Login de pais/responsáveis
   - Sistema de autorizações

3. **Push Notifications**
   - Configurar Expo Push Notifications
   - Alertas automáticos

4. **Backend API**
   - Servidor Node.js/Express
   - Banco de dados (MongoDB/PostgreSQL)

## Contato & Suporte

Para dúvidas ou problemas, verifique:
- [Documentação Expo](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [React Navigation Docs](https://reactnavigation.org)

---

**Desenvolvido com React Native + Expo** 🚀
