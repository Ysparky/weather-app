// MODEL LAYER - MVVM Architecture
// Handles API interactions and data fetching from OpenWeatherMap

import axios from 'axios';
import { WeatherResponse, ForecastResponse, WeatherError, Coordinates } from './WeatherModels';

export class WeatherService {
  private readonly baseUrl = 'https://api.openweathermap.org/data/2.5';
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Fetches current weather data by coordinates
   */
  async getCurrentWeather(coords: Coordinates): Promise<WeatherResponse> {
    try {
      const response = await axios.get<WeatherResponse>(
        `${this.baseUrl}/weather`,
        {
          params: {
            lat: coords.lat,
            lon: coords.lon,
            appid: this.apiKey,
            units: 'metric', // Use Celsius
            lang: 'es' // Spanish language for descriptions
          },
          timeout: 10000 // 10 seconds timeout
        }
      );

      return response.data;
    } catch (error) {
      throw this.handleApiError(error);
    }
  }

  /**
   * Fetches current weather data by city name
   */
  async getCurrentWeatherByCity(cityName: string): Promise<WeatherResponse> {
    try {
      const response = await axios.get<WeatherResponse>(
        `${this.baseUrl}/weather`,
        {
          params: {
            q: cityName,
            appid: this.apiKey,
            units: 'metric',
            lang: 'es'
          },
          timeout: 10000
        }
      );

      return response.data;
    } catch (error) {
      throw this.handleApiError(error);
    }
  }

  /**
   * Fetches 5-day weather forecast by coordinates
   */
  async getWeatherForecast(coords: Coordinates): Promise<ForecastResponse> {
    try {
      const response = await axios.get<ForecastResponse>(
        `${this.baseUrl}/forecast`,
        {
          params: {
            lat: coords.lat,
            lon: coords.lon,
            appid: this.apiKey,
            units: 'metric',
            lang: 'es'
          },
          timeout: 10000
        }
      );

      return response.data;
    } catch (error) {
      throw this.handleApiError(error);
    }
  }

  /**
   * Fetches 5-day weather forecast by city name
   */
  async getWeatherForecastByCity(cityName: string): Promise<ForecastResponse> {
    try {
      const response = await axios.get<ForecastResponse>(
        `${this.baseUrl}/forecast`,
        {
          params: {
            q: cityName,
            appid: this.apiKey,
            units: 'metric',
            lang: 'es'
          },
          timeout: 10000
        }
      );

      return response.data;
    } catch (error) {
      throw this.handleApiError(error);
    }
  }

  /**
   * Gets weather icon URL from OpenWeatherMap
   */
  getWeatherIconUrl(iconCode: string, size: '2x' | '4x' = '2x'): string {
    return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
  }

  /**
   * Handles API errors and converts them to WeatherError format
   */
  private handleApiError(error: any): WeatherError {
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        return {
          message: 'Tiempo de espera agotado. Verifica tu conexión a internet.',
          type: 'NETWORK_ERROR'
        };
      }

      if (error.response) {
        // API responded with error status
        const status = error.response.status;
        const data = error.response.data;

        switch (status) {
          case 401:
            return {
              message: 'Clave API inválida. Verifica tu configuración.',
              code: status,
              type: 'API_ERROR'
            };
          case 404:
            return {
              message: 'Ciudad no encontrada. Verifica el nombre de la ciudad.',
              code: status,
              type: 'API_ERROR'
            };
          case 429:
            return {
              message: 'Límite de solicitudes excedido. Intenta más tarde.',
              code: status,
              type: 'API_ERROR'
            };
          default:
            return {
              message: data?.message || 'Error del servidor. Intenta más tarde.',
              code: status,
              type: 'API_ERROR'
            };
        }
      }

      if (error.request) {
        // Network error
        return {
          message: 'Error de conexión. Verifica tu conexión a internet.',
          type: 'NETWORK_ERROR'
        };
      }
    }

    // Generic error
    return {
      message: 'Error inesperado. Intenta más tarde.',
      type: 'API_ERROR'
    };
  }
}

// Singleton instance factory
let weatherServiceInstance: WeatherService | null = null;

export const createWeatherService = (apiKey: string): WeatherService => {
  if (!weatherServiceInstance) {
    weatherServiceInstance = new WeatherService(apiKey);
  }
  return weatherServiceInstance;
};

export const getWeatherService = (): WeatherService => {
  if (!weatherServiceInstance) {
    throw new Error('WeatherService not initialized. Call createWeatherService first.');
  }
  return weatherServiceInstance;
};
