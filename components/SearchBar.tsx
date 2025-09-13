// VIEW LAYER - MVVM Architecture
// Search bar component for city weather search

import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Text,
  ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WeatherViewModel } from '../viewmodels/WeatherViewModel';

interface SearchBarProps {
  viewModel: WeatherViewModel;
  onSearch: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ viewModel, onSearch }) => {
  const [localQuery, setLocalQuery] = useState('');

  const handleSearch = () => {
    if (localQuery.trim()) {
      onSearch(localQuery.trim());
    }
  };

  const handleLocationPress = async () => {
    // Clear search input when user requests current location
    setLocalQuery('');
    
    if (!viewModel.hasLocationPermission) {
      await viewModel.requestLocationPermission();
    }
    if (viewModel.hasLocationPermission) {
      await viewModel.fetchCurrentLocationWeather();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.inputContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder="Buscar ciudad..."
            placeholderTextColor="#999"
            value={localQuery}
            onChangeText={setLocalQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoCapitalize="words"
            autoCorrect={false}
          />
          {viewModel.isSearching && (
            <ActivityIndicator size="small" color="#007AFF" style={styles.loadingIcon} />
          )}
        </View>
        
        <TouchableOpacity 
          style={styles.searchButton}
          onPress={handleSearch}
          disabled={viewModel.isSearching || !localQuery.trim()}
        >
          <Text style={[
            styles.searchButtonText,
            (!localQuery.trim() || viewModel.isSearching) && styles.disabledText
          ]}>
            Buscar
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.locationButton}
        onPress={handleLocationPress}
        disabled={viewModel.isLoadingLocation}
      >
        {viewModel.isLoadingLocation ? (
          <ActivityIndicator size="small" color="#007AFF" />
        ) : (
          <Ionicons 
            name={viewModel.hasLocationPermission ? "location" : "location-outline"} 
            size={20} 
            color="#007AFF" 
          />
        )}
        <Text style={styles.locationButtonText}>
          {viewModel.hasLocationPermission ? 'Mi ubicación' : 'Permitir ubicación'}
        </Text>
      </TouchableOpacity>

      {viewModel.searchError && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={16} color="#FF3B30" />
          <Text style={styles.errorText}>{viewModel.searchError.message}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: '#333',
  },
  loadingIcon: {
    marginLeft: 8,
  },
  searchButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  disabledText: {
    opacity: 0.5,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    paddingVertical: 12,
    borderRadius: 12,
  },
  locationButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 14,
    marginLeft: 6,
    flex: 1,
  },
});
