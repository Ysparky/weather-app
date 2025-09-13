// MODEL LAYER - MVVM Architecture
// Handles location services and permissions

import * as Location from 'expo-location';
import { LocationData, WeatherError } from '../models/WeatherModels';

export class LocationService {
  /**
   * Requests location permissions from the user
   */
  async requestLocationPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting location permission:', error);
      return false;
    }
  }

  /**
   * Gets the current location of the device
   */
  async getCurrentLocation(): Promise<LocationData> {
    try {
      // Check if location services are enabled
      const enabled = await Location.hasServicesEnabledAsync();
      if (!enabled) {
        throw {
          message: 'Los servicios de ubicación están deshabilitados. Actívalos en configuración.',
          type: 'LOCATION_ERROR'
        } as WeatherError;
      }

      // Check permissions
      const { status } = await Location.getForegroundPermissionsAsync();
      if (status !== 'granted') {
        const permissionResult = await this.requestLocationPermission();
        if (!permissionResult) {
          throw {
            message: 'Se requieren permisos de ubicación para obtener el clima local.',
            type: 'PERMISSION_ERROR'
          } as WeatherError;
        }
      }

      // Get current position
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 10000, // 10 seconds
        distanceInterval: 100 // 100 meters
      });

      // Get address information (optional)
      let city: string | undefined;
      let country: string | undefined;

      try {
        const reverseGeocode = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude
        });

        if (reverseGeocode.length > 0) {
          const address = reverseGeocode[0];
          city = address.city || address.subregion || address.region || '';
          country = address.country || '';
        }
      } catch (geocodeError) {
        console.warn('Could not get address information:', geocodeError);
        // Continue without address info
      }

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        city,
        country
      };
    } catch (error) {
      if ((error as WeatherError).type) {
        throw error;
      }

      console.error('Error getting current location:', error);
      throw {
        message: 'No se pudo obtener la ubicación actual. Verifica los permisos y configuración.',
        type: 'LOCATION_ERROR'
      } as WeatherError;
    }
  }

  /**
   * Checks if location permissions are granted
   */
  async hasLocationPermission(): Promise<boolean> {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error checking location permission:', error);
      return false;
    }
  }

  /**
   * Gets location by address/city name using geocoding
   */
  async getLocationByAddress(address: string): Promise<LocationData> {
    try {
      const geocoded = await Location.geocodeAsync(address);

      if (geocoded.length === 0) {
        throw {
          message: `No se encontró la ubicación: ${address}`,
          type: 'LOCATION_ERROR'
        } as WeatherError;
      }

      const location = geocoded[0];
      return {
        latitude: location.latitude,
        longitude: location.longitude,
        city: address
      };
    } catch (error) {
      if ((error as WeatherError).type) {
        throw error;
      }

      console.error('Error geocoding address:', error);
      throw {
        message: `Error al buscar la ubicación: ${address}`,
        type: 'LOCATION_ERROR'
      } as WeatherError;
    }
  }
}

// Singleton instance
let locationServiceInstance: LocationService | null = null;

export const getLocationService = (): LocationService => {
  if (!locationServiceInstance) {
    locationServiceInstance = new LocationService();
  }
  return locationServiceInstance;
};
