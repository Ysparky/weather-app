# Aplicación del Clima con Arquitectura MVVM 🌤️

Una aplicación móvil desarrollada con React Native y Expo que implementa el patrón de arquitectura **MVVM (Model-View-ViewModel)** para mostrar información meteorológica usando la API de OpenWeatherMap.

## 🎯 Objetivo del Proyecto

Desarrollar una aplicación móvil que demuestre la implementación del patrón MVVM con:
- Consumo de API público (OpenWeatherMap)
- Separación clara de responsabilidades
- Interfaz moderna y funcional
- Manejo robusto de errores y estados de carga

## 🏗️ Arquitectura MVVM

### Model (Modelo)
- **Ubicación**: `/models/`, `/services/`
- **Responsabilidad**: Manejo de datos, API calls, servicios de ubicación
- **Archivos**: `WeatherModels.ts`, `WeatherService.ts`, `LocationService.ts`

### View (Vista)
- **Ubicación**: `/components/`, `/screens/`
- **Responsabilidad**: Interfaz de usuario, renderizado, eventos
- **Archivos**: `WeatherScreen.tsx`, `WeatherCard.tsx`, `ForecastCard.tsx`, etc.

### ViewModel
- **Ubicación**: `/viewmodels/`
- **Responsabilidad**: Lógica de presentación, gestión de estado
- **Archivo**: `WeatherViewModel.ts`

## 🚀 Configuración e Instalación

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar API Key
1. Obtén una API key gratuita de [OpenWeatherMap](https://openweathermap.org/api)
2. Reemplaza `YOUR_API_KEY_HERE` en `screens/WeatherScreen.tsx`:
```typescript
const OPENWEATHER_API_KEY = 'tu_api_key_aqui';
```

### 3. Ejecutar la aplicación
```bash
npx expo start
```

Opciones disponibles:
- **Expo Go**: Escanea el código QR con la app Expo Go
- **Simulador iOS**: Presiona `i` en la terminal
- **Emulador Android**: Presiona `a` en la terminal
- **Web**: Presiona `w` en la terminal

## ✨ Funcionalidades

- 🌍 **Clima por ubicación GPS**: Obtiene automáticamente el clima de tu ubicación
- 🔍 **Búsqueda por ciudad**: Busca el clima de cualquier ciudad del mundo
- 📅 **Pronóstico 5 días**: Muestra el pronóstico extendido
- 🔄 **Actualización manual**: Pull-to-refresh para actualizar datos
- 📱 **Interfaz moderna**: Diseño limpio y responsive
- ⚠️ **Manejo de errores**: Mensajes informativos para diferentes tipos de error
- 🔒 **Permisos**: Solicitud inteligente de permisos de ubicación

## 📱 Capturas de Pantalla

<div align="center">
  <img src="https://github.com/Ysparky/weather-app/raw/main/_screenshots/initial_screen.png" alt="Pantalla inicial" width="200"/>
  <img src="https://github.com/Ysparky/weather-app/raw/main/_screenshots/current_weather.png" alt="Clima actual" width="200"/>
  <img src="https://github.com/Ysparky/weather-app/raw/main/_screenshots/weather_by_city.png" alt="Búsqueda por ciudad" width="200"/>
  <img src="https://github.com/Ysparky/weather-app/raw/main/_screenshots/foreground.png" alt="Vista completa" width="200"/>
</div>

### Características visuales:
- **Pantalla inicial**: Interfaz limpia con búsqueda y ubicación
- **Clima actual**: Información detallada con iconos y datos meteorológicos
- **Búsqueda por ciudad**: Funcionalidad de búsqueda con resultados precisos
- **Pronóstico extendido**: Vista de 5 días con scroll horizontal

## 📁 Estructura del Proyecto

```
weather-app/
├── models/                 # MODEL LAYER
│   ├── WeatherModels.ts   # Interfaces y tipos de datos
│   └── WeatherService.ts  # Servicio de API del clima
├── services/              # MODEL LAYER
│   └── LocationService.ts # Servicio de ubicación
├── viewmodels/            # VIEWMODEL LAYER
│   └── WeatherViewModel.ts # Lógica de presentación
├── components/            # VIEW LAYER
│   ├── WeatherCard.tsx    # Tarjeta del clima actual
│   ├── ForecastCard.tsx   # Tarjeta de pronóstico
│   ├── SearchBar.tsx      # Barra de búsqueda
│   ├── LoadingScreen.tsx  # Pantalla de carga
│   └── ErrorScreen.tsx    # Pantalla de error
├── screens/               # VIEW LAYER
│   └── WeatherScreen.tsx  # Pantalla principal
└── MVVM_DOCUMENTATION.md  # Documentación detallada
```

## 🛠️ Tecnologías Utilizadas

- **React Native + Expo**: Framework de desarrollo móvil
- **TypeScript**: Tipado estático
- **Axios**: Cliente HTTP para API calls
- **Expo Location**: Servicios de geolocalización
- **OpenWeatherMap API**: Datos meteorológicos
- **React Hooks**: Gestión de estado

## 🔧 Desarrollo

### Comandos útiles
```bash
# Iniciar en modo desarrollo
npm start

# Ejecutar en iOS
npm run ios

# Ejecutar en Android
npm run android

# Ejecutar en web
npm run web

# Linting
npm run lint
```

## 📝 Notas Importantes

1. **API Key requerida**: La aplicación necesita una API key válida de OpenWeatherMap
2. **Permisos de ubicación**: Se solicitan automáticamente para funcionalidad GPS
3. **Conexión a internet**: Requerida para obtener datos del clima
4. **Compatibilidad**: Funciona en iOS, Android y Web