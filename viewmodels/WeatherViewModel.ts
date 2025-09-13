// VIEWMODEL LAYER - MVVM Architecture
// Manages presentation logic and acts as bridge between Model and View

import { useCallback, useEffect, useState } from 'react';
import { Coordinates, ForecastResponse, LocationData, WeatherError, WeatherResponse } from '../models/WeatherModels';
import { createWeatherService } from '../models/WeatherService';
import { getLocationService } from '../services/LocationService';

// ViewModel state interface
export interface WeatherViewModelState {
  // Current weather data
  currentWeather: WeatherResponse | null;
  forecast: ForecastResponse | null;

  // Loading states
  isLoadingWeather: boolean;
  isLoadingForecast: boolean;
  isLoadingLocation: boolean;

  // Error states
  weatherError: WeatherError | null;
  forecastError: WeatherError | null;
  locationError: WeatherError | null;

  // Location data
  currentLocation: LocationData | null;
  hasLocationPermission: boolean;

  // Search functionality
  searchQuery: string;
  isSearching: boolean;
  searchError: WeatherError | null;

  // Last update timestamp
  lastUpdated: Date | null;
}

// Initial state
const initialState: WeatherViewModelState = {
  currentWeather: null,
  forecast: null,
  isLoadingWeather: false,
  isLoadingForecast: false,
  isLoadingLocation: false,
  weatherError: null,
  forecastError: null,
  locationError: null,
  currentLocation: null,
  hasLocationPermission: false,
  searchQuery: '',
  isSearching: false,
  searchError: null,
  lastUpdated: null,
};

export const useWeatherViewModel = (apiKey: string) => {
  // State management
  const [state, setState] = useState<WeatherViewModelState>(initialState);

  // Services
  const weatherService = createWeatherService(apiKey);
  const locationService = getLocationService();

  // Update state helper
  const updateState = useCallback((updates: Partial<WeatherViewModelState>) => {
    setState(prevState => ({ ...prevState, ...updates }));
  }, []);

  // Clear errors
  const clearErrors = useCallback(() => {
    updateState({
      weatherError: null,
      forecastError: null,
      locationError: null,
      searchError: null,
    });
  }, [updateState]);

  // Initialize location permissions
  const initializeLocation = useCallback(async () => {
    try {
      updateState({ isLoadingLocation: true, locationError: null });

      const hasPermission = await locationService.hasLocationPermission();
      updateState({ hasLocationPermission: hasPermission });

      if (hasPermission) {
        const location = await locationService.getCurrentLocation();
        updateState({
          currentLocation: location,
          isLoadingLocation: false
        });
        return location;
      } else {
        updateState({ isLoadingLocation: false });
        return null;
      }
    } catch (error) {
      const locationError = error as WeatherError;
      updateState({
        locationError,
        isLoadingLocation: false
      });
      return null;
    }
  }, [locationService, updateState]);

  // Request location permission
  const requestLocationPermission = useCallback(async (): Promise<boolean> => {
    try {
      updateState({ isLoadingLocation: true, locationError: null });

      const granted = await locationService.requestLocationPermission();
      updateState({
        hasLocationPermission: granted,
        isLoadingLocation: false
      });

      if (granted) {
        const location = await locationService.getCurrentLocation();
        updateState({ currentLocation: location });
        return true;
      }

      return false;
    } catch (error) {
      const locationError = error as WeatherError;
      updateState({
        locationError,
        isLoadingLocation: false,
        hasLocationPermission: false
      });
      return false;
    }
  }, [locationService, updateState]);

  // Fetch current weather by coordinates
  const fetchWeatherByCoordinates = useCallback(async (coords: Coordinates) => {
    try {
      updateState({ isLoadingWeather: true, weatherError: null });

      const weather = await weatherService.getCurrentWeather(coords);
      updateState({
        currentWeather: weather,
        isLoadingWeather: false,
        lastUpdated: new Date()
      });

      return weather;
    } catch (error) {
      const weatherError = error as WeatherError;
      updateState({
        weatherError,
        isLoadingWeather: false
      });
      throw error;
    }
  }, [weatherService, updateState]);

  // Fetch forecast by coordinates
  const fetchForecastByCoordinates = useCallback(async (coords: Coordinates) => {
    try {
      updateState({ isLoadingForecast: true, forecastError: null });

      const forecast = await weatherService.getWeatherForecast(coords);
      updateState({
        forecast,
        isLoadingForecast: false
      });

      return forecast;
    } catch (error) {
      const forecastError = error as WeatherError;
      updateState({
        forecastError,
        isLoadingForecast: false
      });
      throw error;
    }
  }, [weatherService, updateState]);

  // Fetch weather for current location
  const fetchCurrentLocationWeather = useCallback(async () => {
    try {
      // Always get fresh location data when user explicitly requests current location
      const location = await initializeLocation();
      if (!location) {
        throw {
          message: 'No se pudo obtener la ubicación actual',
          type: 'LOCATION_ERROR'
        } as WeatherError;
      }

      const coords: Coordinates = {
        lat: location.latitude,
        lon: location.longitude
      };

      // Clear search state when fetching current location
      updateState({
        searchQuery: '',
        searchError: null
      });

      // Fetch both weather and forecast
      await Promise.all([
        fetchWeatherByCoordinates(coords),
        fetchForecastByCoordinates(coords)
      ]);

    } catch (error) {
      console.error('Error fetching current location weather:', error);
      // Errors are already handled in individual fetch functions
    }
  }, [initializeLocation, fetchWeatherByCoordinates, fetchForecastByCoordinates, updateState]);

  // Search weather by city name
  const searchWeatherByCity = useCallback(async (cityName: string) => {
    if (!cityName.trim()) {
      updateState({
        searchError: {
          message: 'Ingresa el nombre de una ciudad',
          type: 'API_ERROR'
        }
      });
      return;
    }

    try {
      updateState({
        isSearching: true,
        searchError: null,
        searchQuery: cityName.trim()
      });

      // Fetch both weather and forecast for the city
      const [weather, forecast] = await Promise.all([
        weatherService.getCurrentWeatherByCity(cityName),
        weatherService.getWeatherForecastByCity(cityName)
      ]);

      updateState({
        currentWeather: weather,
        forecast,
        isSearching: false,
        lastUpdated: new Date(),
        // Update location info based on search result
        currentLocation: {
          latitude: weather.coord.lat,
          longitude: weather.coord.lon,
          city: weather.name,
          country: weather.sys.country
        }
      });

    } catch (error) {
      const searchError = error as WeatherError;
      updateState({
        searchError,
        isSearching: false
      });
    }
  }, [weatherService, updateState]);

  // Refresh current weather data
  const refreshWeather = useCallback(async () => {
    if (state.currentLocation) {
      await fetchCurrentLocationWeather();
    }
  }, [state.currentLocation, fetchCurrentLocationWeather]);

  // Get weather icon URL
  const getWeatherIconUrl = useCallback((iconCode: string, size: '2x' | '4x' = '2x'): string => {
    return weatherService.getWeatherIconUrl(iconCode, size);
  }, [weatherService]);

  // Format temperature
  const formatTemperature = useCallback((temp: number): string => {
    return `${Math.round(temp)}°C`;
  }, []);

  // Format wind speed
  const formatWindSpeed = useCallback((speed: number): string => {
    return `${Math.round(speed * 3.6)} km/h`; // Convert m/s to km/h
  }, []);

  // Get weather condition in Spanish
  const getWeatherCondition = useCallback((weather: WeatherResponse): string => {
    return weather.weather[0]?.description || 'Desconocido';
  }, []);

  // Check if data is stale (older than 10 minutes)
  const isDataStale = useCallback((): boolean => {
    if (!state.lastUpdated) return true;
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    return state.lastUpdated < tenMinutesAgo;
  }, [state.lastUpdated]);

  // Initialize on mount
  useEffect(() => {
    initializeLocation();
  }, [initializeLocation]);

  // Auto-fetch weather when location is available
  useEffect(() => {
    if (state.currentLocation && !state.currentWeather) {
      fetchCurrentLocationWeather();
    }
  }, [state.currentLocation, state.currentWeather, fetchCurrentLocationWeather]);

  return {
    // State
    ...state,

    // Computed properties
    isDataStale: isDataStale(),
    hasWeatherData: !!state.currentWeather,
    hasForecastData: !!state.forecast,
    isLoading: state.isLoadingWeather || state.isLoadingForecast || state.isLoadingLocation || state.isSearching,

    // Actions
    initializeLocation,
    requestLocationPermission,
    fetchCurrentLocationWeather,
    searchWeatherByCity,
    refreshWeather,
    clearErrors,

    // Utility functions
    getWeatherIconUrl,
    formatTemperature,
    formatWindSpeed,
    getWeatherCondition,

    // State updaters
    updateSearchQuery: (query: string) => updateState({ searchQuery: query }),
  };
};

export type WeatherViewModel = ReturnType<typeof useWeatherViewModel>;
