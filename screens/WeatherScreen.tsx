// VIEW LAYER - MVVM Architecture
// Main weather screen that integrates all components

import React from 'react';
import {
  Alert,
  RefreshControl,
  // SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ErrorScreen } from '../components/ErrorScreen';
import { ForecastCard } from '../components/ForecastCard';
import { LoadingScreen } from '../components/LoadingScreen';
import { SearchBar } from '../components/SearchBar';
import { WeatherCard } from '../components/WeatherCard';
import { useWeatherViewModel } from '../viewmodels/WeatherViewModel';

// You need to replace this with your actual OpenWeatherMap API key
const OPENWEATHER_API_KEY = 'c2db8bfb23eba47651fdff69c8fb60e5';

export const WeatherScreen: React.FC = () => {
  const viewModel = useWeatherViewModel(OPENWEATHER_API_KEY);

  const handleSearch = async (query: string) => {
    await viewModel.searchWeatherByCity(query);
  };

  const handleRefresh = async () => {
    await viewModel.refreshWeather();
  };

  const handleRetry = async () => {
    viewModel.clearErrors();
    if (viewModel.hasLocationPermission) {
      await viewModel.fetchCurrentLocationWeather();
    } else {
      await viewModel.initializeLocation();
    }
  };

  const showApiKeyAlert = () => {
    Alert.alert(
      'API Key Requerida',
      'Para usar esta aplicación, necesitas obtener una API key gratuita de OpenWeatherMap y reemplazar "YOUR_API_KEY_HERE" en el código.',
      [
        {
          text: 'Entendido',
          style: 'default'
        }
      ]
    );
  };

  // Show API key alert if not configured
  // React.useEffect(() => {
  //   if (OPENWEATHER_API_KEY === 'c2db8bfb23eba47651fdff69c8fb60e5') {
  //     showApiKeyAlert();
  //   }
  // }, []);

  // Show loading screen during initial load
  if (viewModel.isLoadingLocation && !viewModel.hasWeatherData) {
    return <LoadingScreen message="Obteniendo ubicación..." />;
  }

  // Show error screen if there's a critical error and no data
  const criticalError = viewModel.locationError || viewModel.weatherError;
  if (criticalError && !viewModel.hasWeatherData) {
    return (
      <ErrorScreen
        error={criticalError}
        onRetry={handleRetry}
        onDismiss={viewModel.clearErrors}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

      <SearchBar
        viewModel={viewModel}
        onSearch={handleSearch}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={viewModel.isLoading}
            onRefresh={handleRefresh}
            tintColor="#007AFF"
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {viewModel.hasWeatherData && (
          <WeatherCard
            weather={viewModel.currentWeather!}
            viewModel={viewModel}
            onRefresh={handleRefresh}
          />
        )}

        {viewModel.hasForecastData && (
          <ForecastCard
            forecast={viewModel.forecast!}
            viewModel={viewModel}
          />
        )}

        {/* Show error messages for non-critical errors */}
        {viewModel.searchError && viewModel.hasWeatherData && (
          <View style={styles.errorContainer}>
            <ErrorScreen
              error={viewModel.searchError}
              onDismiss={() => viewModel.clearErrors()}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  errorContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
});
