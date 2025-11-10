import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import axios from 'axios';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

interface WeatherData {
  name: string;
  country: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  feelsLike: number;
  icon: string;
  visibility: number;
}

export default function WeatherScreen() {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = '65cd5bbb91f8778e2242fbdc4d185eb7';
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  const fetchWeather = async () => {
    if (!location.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên thành phố!');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          q: location.trim(),
          appid: API_KEY,
          units: 'metric',
          lang: 'vi'
        },
        timeout: 10000, // 10 second timeout
      });
      
      const data = response.data;
      
      const weather: WeatherData = {
        name: data.name,
        country: data.sys.country,
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        pressure: data.main.pressure,
        feelsLike: Math.round(data.main.feels_like),
        icon: data.weather[0].icon,
        visibility: Math.round(data.visibility / 1000),
      };
      setWeatherData(weather);
      
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          // Server responded with error status
          const message = error.response.data?.message || 'Không tìm thấy thành phố này!';
          Alert.alert('Lỗi', message);
        } else if (error.request) {
          // Network error
          Alert.alert('Lỗi', 'Không thể kết nối đến dịch vụ thời tiết!');
        } else {
          // Other error
          Alert.alert('Lỗi', 'Đã xảy ra lỗi khi lấy dữ liệu thời tiết!');
        }
      } else {
        Alert.alert('Lỗi', 'Đã xảy ra lỗi không xác định!');
      }
      console.error('Weather API Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherEmoji = (iconCode: string) => {
    const iconMap: { [key: string]: string } = {
      '01d': '☀️', '01n': '🌙',
      '02d': '⛅', '02n': '☁️',
      '03d': '☁️', '03n': '☁️',
      '04d': '☁️', '04n': '☁️',
      '09d': '🌧️', '09n': '🌧️',
      '10d': '🌦️', '10n': '🌧️',
      '11d': '⛈️', '11n': '⛈️',
      '13d': '❄️', '13n': '❄️',
      '50d': '🌫️', '50n': '🌫️',
    };
    return iconMap[iconCode] || '🌤️';
  };

  const renderWeatherCard = () => {
    if (!weatherData) return null;

    return (
      <ScrollView style={styles.weatherContainer} showsVerticalScrollIndicator={false}>
        {/* Main Weather Card */}
        <View style={styles.mainCard}>
          <View style={styles.locationContainer}>
            <ThemedText style={styles.cityName}>
              {weatherData.name}, {weatherData.country}
            </ThemedText>
          </View>
          
          <View style={styles.mainWeatherInfo}>
            <ThemedText style={styles.weatherEmoji}>
              {getWeatherEmoji(weatherData.icon)}
            </ThemedText>
            <ThemedText style={styles.temperature}>
              {weatherData.temperature}°C
            </ThemedText>
          </View>
          
          <ThemedText style={styles.description}>
            {weatherData.description.charAt(0).toUpperCase() + weatherData.description.slice(1)}
          </ThemedText>
          
          <ThemedText style={styles.feelsLike}>
            Cảm giác như {weatherData.feelsLike}°C
          </ThemedText>
        </View>

        {/* Details Cards */}
        <View style={styles.detailsContainer}>
          <View style={styles.detailCard}>
            <ThemedText style={styles.detailIcon}>💧</ThemedText>
            <ThemedText style={styles.detailLabel}>Độ ẩm</ThemedText>
            <ThemedText style={styles.detailValue}>{weatherData.humidity}%</ThemedText>
          </View>

          <View style={styles.detailCard}>
            <ThemedText style={styles.detailIcon}>💨</ThemedText>
            <ThemedText style={styles.detailLabel}>Gió</ThemedText>
            <ThemedText style={styles.detailValue}>{weatherData.windSpeed} m/s</ThemedText>
          </View>

          <View style={styles.detailCard}>
            <ThemedText style={styles.detailIcon}>🌡️</ThemedText>
            <ThemedText style={styles.detailLabel}>Áp suất</ThemedText>
            <ThemedText style={styles.detailValue}>{weatherData.pressure} hPa</ThemedText>
          </View>

          <View style={styles.detailCard}>
            <ThemedText style={styles.detailIcon}>👁️</ThemedText>
            <ThemedText style={styles.detailLabel}>Tầm nhìn</ThemedText>
            <ThemedText style={styles.detailValue}>{weatherData.visibility} km</ThemedText>
          </View>
        </View>
      </ScrollView>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>🌤️ Dự Báo Thời Tiết</ThemedText>
      
      {/* Search Section */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Nhập tên thành phố (VD: Ho Chi Minh, Hanoi, Da Nang)..."
          placeholderTextColor="#999"
          value={location}
          onChangeText={setLocation}
          onSubmitEditing={fetchWeather}
          editable={!loading}
        />
        <TouchableOpacity 
          style={[styles.searchButton, loading && styles.searchButtonDisabled]} 
          onPress={fetchWeather}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <ThemedText style={styles.searchButtonText}>🔍</ThemedText>
          )}
        </TouchableOpacity>
      </View>

      {/* Weather Content */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <ThemedText style={styles.loadingText}>Đang tải dữ liệu thời tiết...</ThemedText>
        </View>
      ) : weatherData ? (
        renderWeatherCard()
      ) : (
        <View style={styles.emptyContainer}>
          <ThemedText style={styles.emptyIcon}>🌍</ThemedText>
          <ThemedText style={styles.emptyTitle}>Chưa có dữ liệu thời tiết</ThemedText>
          <ThemedText style={styles.emptyHint}>
            Nhập tên thành phố để xem dự báo thời tiết
          </ThemedText>
          <View style={styles.exampleContainer}>
            <ThemedText style={styles.exampleTitle}>Ví dụ:</ThemedText>
            <ThemedText style={styles.exampleText}>
              Ho Chi Minh, Hanoi, Da Nang, Can Tho, Hue
            </ThemedText>
          </View>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingHorizontal: 4,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#007AFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: '#fff',
    minHeight: 44,
  },
  searchButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    minWidth: 50,
  },
  searchButtonDisabled: {
    backgroundColor: '#999',
  },
  searchButtonText: {
    fontSize: 18,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    opacity: 0.7,
  },
  weatherContainer: {
    flex: 1,
    marginHorizontal: 4,
  },
  mainCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    marginBottom: 16,
  },
  locationContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  cityName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  mainWeatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  weatherEmoji: {
    fontSize: 48,
    marginRight: 12,
  },
  temperature: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
    textAlign: 'center',
  },
  feelsLike: {
    fontSize: 14,
    color: '#999',
  },
  detailsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  detailIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyHint: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 20,
  },
  exampleContainer: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#007AFF',
  },
  exampleText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
  },
});