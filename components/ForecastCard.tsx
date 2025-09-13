// VIEW LAYER - MVVM Architecture
// Forecast card component for displaying weather forecast

import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { ForecastResponse, ForecastItem } from '../models/WeatherModels';
import { WeatherViewModel } from '../viewmodels/WeatherViewModel';

interface ForecastCardProps {
  forecast: ForecastResponse;
  viewModel: WeatherViewModel;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({ 
  forecast, 
  viewModel 
}) => {
  // Group forecast items by day (take one item per day at noon)
  const dailyForecast = forecast.list.filter((item, index) => {
    const date = new Date(item.dt * 1000);
    const hour = date.getHours();
    return hour >= 12 && hour <= 15; // Around noon
  }).slice(0, 5); // Next 5 days

  const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp * 1000);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hoy';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Mañana';
    } else {
      return date.toLocaleDateString('es-ES', { weekday: 'short' });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pronóstico de 5 días</Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {dailyForecast.map((item: ForecastItem, index: number) => (
          <View key={index} style={styles.forecastItem}>
            <Text style={styles.dayText}>
              {formatDate(item.dt)}
            </Text>
            
            <Image 
              source={{ uri: viewModel.getWeatherIconUrl(item.weather[0].icon) }}
              style={styles.forecastIcon}
              resizeMode="contain"
            />
            
            <Text style={styles.highTemp}>
              {viewModel.formatTemperature(item.main.temp_max)}
            </Text>
            
            <Text style={styles.lowTemp}>
              {viewModel.formatTemperature(item.main.temp_min)}
            </Text>
            
            <Text style={styles.precipitation}>
              {Math.round(item.pop * 100)}%
            </Text>
          </View>
        ))}
      </ScrollView>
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
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  scrollContent: {
    paddingHorizontal: 4,
  },
  forecastItem: {
    alignItems: 'center',
    marginRight: 20,
    minWidth: 60,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  forecastIcon: {
    width: 50,
    height: 50,
    marginBottom: 8,
  },
  highTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  lowTemp: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  precipitation: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: '500',
  },
});
