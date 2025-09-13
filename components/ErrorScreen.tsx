// VIEW LAYER - MVVM Architecture
// Error screen component for displaying errors

import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WeatherError } from '../models/WeatherModels';

interface ErrorScreenProps {
  error: WeatherError;
  onRetry?: () => void;
  onDismiss?: () => void;
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({
  error,
  onRetry,
  onDismiss
}) => {
  const getErrorIcon = (errorType: WeatherError['type']): 'wifi-outline' | 'location-outline' | 'lock-closed-outline' | 'alert-circle-outline' => {
    switch (errorType) {
      case 'NETWORK_ERROR':
        return 'wifi-outline';
      case 'LOCATION_ERROR':
        return 'location-outline';
      case 'PERMISSION_ERROR':
        return 'lock-closed-outline';
      case 'API_ERROR':
      default:
        return 'alert-circle-outline';
    }
  };

  const getErrorColor = (errorType: WeatherError['type']): string => {
    switch (errorType) {
      case 'NETWORK_ERROR':
        return '#FF9500';
      case 'LOCATION_ERROR':
        return '#007AFF';
      case 'PERMISSION_ERROR':
        return '#FF3B30';
      case 'API_ERROR':
      default:
        return '#FF3B30';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Ionicons
          name={getErrorIcon(error.type)}
          size={80}
          color={getErrorColor(error.type)}
        />

        <Text style={styles.title}>¡Oops!</Text>
        <Text style={styles.message}>{error.message}</Text>

        {error.code && (
          <Text style={styles.errorCode}>Código de error: {error.code}</Text>
        )}

        <View style={styles.buttonContainer}>
          {onRetry && (
            <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
              <Ionicons name="refresh" size={20} color="#FFFFFF" />
              <Text style={styles.retryButtonText}>Reintentar</Text>
            </TouchableOpacity>
          )}

          {onDismiss && (
            <TouchableOpacity style={styles.dismissButton} onPress={onDismiss}>
              <Text style={styles.dismissButtonText}>Cerrar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 10,
  },
  errorCode: {
    fontSize: 12,
    color: '#999',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 6,
  },
  dismissButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  dismissButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
