// VIEW LAYER - MVVM Architecture
// Weather card component for displaying current weather information

import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WeatherResponse } from '../models/WeatherModels';
import { WeatherViewModel } from '../viewmodels/WeatherViewModel';

interface WeatherCardProps {
  weather: WeatherResponse;
  viewModel: WeatherViewModel;
  onRefresh: () => void;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ 
  weather, 
  viewModel, 
  onRefresh 
}) => {
  const iconUrl = viewModel.getWeatherIconUrl(weather.weather[0].icon, '4x');
  const condition = viewModel.getWeatherCondition(weather);
  const temperature = viewModel.formatTemperature(weather.main.temp);
  const feelsLike = viewModel.formatTemperature(weather.main.feels_like);
  const windSpeed = viewModel.formatWindSpeed(weather.wind.speed);

  return (
    <View style={styles.container}>
      {/* Header with location and refresh button */}
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={16} color="#666" />
          <Text style={styles.locationText}>
            {weather.name}, {weather.sys.country}
          </Text>
        </View>
        <TouchableOpacity 
          onPress={onRefresh}
          style={styles.refreshButton}
          disabled={viewModel.isLoading}
        >
          <Ionicons 
            name="refresh" 
            size={20} 
            color="#007AFF"
            style={viewModel.isLoading ? styles.rotating : undefined}
          />
        </TouchableOpacity>
      </View>

      {/* Main weather display */}
      <View style={styles.mainWeather}>
        <Image 
          source={{ uri: iconUrl }} 
          style={styles.weatherIcon}
          resizeMode="contain"
        />
        <Text style={styles.temperature}>{temperature}</Text>
        <Text style={styles.condition}>{condition}</Text>
        <Text style={styles.feelsLike}>Sensación térmica {feelsLike}</Text>
      </View>

      {/* Weather details grid */}
      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <Ionicons name="thermometer" size={20} color="#FF6B6B" />
          <Text style={styles.detailLabel}>Mín/Máx</Text>
          <Text style={styles.detailValue}>
            {viewModel.formatTemperature(weather.main.temp_min)} / {viewModel.formatTemperature(weather.main.temp_max)}
          </Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="water" size={20} color="#4ECDC4" />
          <Text style={styles.detailLabel}>Humedad</Text>
          <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="speedometer" size={20} color="#45B7D1" />
          <Text style={styles.detailLabel}>Presión</Text>
          <Text style={styles.detailValue}>{weather.main.pressure} hPa</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="flag" size={20} color="#96CEB4" />
          <Text style={styles.detailLabel}>Viento</Text>
          <Text style={styles.detailValue}>{windSpeed}</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="eye" size={20} color="#FECA57" />
          <Text style={styles.detailLabel}>Visibilidad</Text>
          <Text style={styles.detailValue}>{(weather.visibility / 1000).toFixed(1)} km</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="cloud" size={20} color="#A8A8A8" />
          <Text style={styles.detailLabel}>Nubes</Text>
          <Text style={styles.detailValue}>{weather.clouds.all}%</Text>
        </View>
      </View>

      {/* Last updated */}
      {viewModel.lastUpdated && (
        <Text style={styles.lastUpdated}>
          Última actualización: {viewModel.lastUpdated.toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4,
  },
  refreshButton: {
    padding: 8,
  },
  rotating: {
    transform: [{ rotate: '180deg' }],
  },
  mainWeather: {
    alignItems: 'center',
    marginBottom: 30,
  },
  weatherIcon: {
    width: 120,
    height: 120,
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    marginTop: -10,
  },
  condition: {
    fontSize: 18,
    color: '#666',
    textTransform: 'capitalize',
    marginTop: 4,
  },
  feelsLike: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  detailItem: {
    width: '48%',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  lastUpdated: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 16,
  },
});
