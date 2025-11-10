import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function CalculatorScreen() {
  const [mathScore, setMathScore] = useState('');
  const [physicsScore, setPhysicsScore] = useState('');
  const [chemistryScore, setChemistryScore] = useState('');
  const [average, setAverage] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const inputBackgroundColor = useThemeColor(
    { light: '#ffffff', dark: '#2a2a2a' },
    'background'
  );
  const borderColor = useThemeColor(
    { light: '#e0e0e0', dark: '#444444' },
    'text'
  );

  const validateInput = (score: string): boolean => {
    const num = parseFloat(score);
    return !isNaN(num) && num >= 0 && num <= 10;
  };

  const getGrade = (average: number): { grade: string; color: string; emoji: string } => {
    if (average >= 9.25) return { grade: 'Xuất sắc', color: '#4CAF50', emoji: '🏆' };
    if (average >= 8) return { grade: 'Giỏi', color: '#2196F3'  , emoji: '⭐' };
    if (average >= 6.5) return { grade: 'Khá', color: '#FF9800', emoji: '👍' };
    if (average >= 5) return { grade: 'Trung bình', color: '#FFC107', emoji: '👌' };
    return { grade: 'Yếu', color: '#F44336', emoji: '📉' };
  };

  const calculateAverage = () => {
    if (!mathScore.trim() || !physicsScore.trim() || !chemistryScore.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ điểm 3 môn học');
      return;
    }

    if (!validateInput(mathScore) || !validateInput(physicsScore) || !validateInput(chemistryScore)) {
      Alert.alert('Lỗi', 'Điểm phải là số từ 0 đến 10');
      return;
    }

    const math = parseFloat(mathScore);
    const physics = parseFloat(physicsScore);
    const chemistry = parseFloat(chemistryScore);

    const avg = (math + physics + chemistry) / 3;
    setAverage(avg);
    setShowResult(true);
  };

  const resetForm = () => {
    setMathScore('');
    setPhysicsScore('');
    setChemistryScore('');
    setAverage(null);
    setShowResult(false);
  };

  const gradeInfo = average !== null ? getGrade(average) : null;

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            Tính Điểm Trung Bình
          </ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            Nhập điểm 3 môn học để tính điểm trung bình
          </ThemedText>
        </ThemedView>

        {/* Input Form */}
        <ThemedView style={styles.formSection}>
          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.inputLabel}>Toán</ThemedText>
            <TextInput
              style={[
                styles.textInput,
                { 
                  backgroundColor: inputBackgroundColor,
                  borderColor,
                  color: useThemeColor({}, 'text'),
                }
              ]}
              value={mathScore}
              onChangeText={setMathScore}
              placeholder="Nhập điểm Toán (0-10)"
              keyboardType="decimal-pad"
              maxLength={4}
              placeholderTextColor={useThemeColor({ light: '#999', dark: '#666' }, 'text')}
            />
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.inputLabel}>Lý</ThemedText>
            <TextInput
              style={[
                styles.textInput,
                { 
                  backgroundColor: inputBackgroundColor,
                  borderColor,
                  color: useThemeColor({}, 'text'),
                }
              ]}
              value={physicsScore}
              onChangeText={setPhysicsScore}
              placeholder="Nhập điểm Lý (0-10)"
              keyboardType="decimal-pad"
              maxLength={4}
              placeholderTextColor={useThemeColor({ light: '#999', dark: '#666' }, 'text')}
            />
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.inputLabel}>Hóa</ThemedText>
            <TextInput
              style={[
                styles.textInput,
                { 
                  backgroundColor: inputBackgroundColor,
                  borderColor,
                  color: useThemeColor({}, 'text'),
                }
              ]}
              value={chemistryScore}
              onChangeText={setChemistryScore}
              placeholder="Nhập điểm Hóa (0-10)"
              keyboardType="decimal-pad"
              maxLength={4}
              placeholderTextColor={useThemeColor({ light: '#999', dark: '#666' }, 'text')}
            />
          </ThemedView>
        </ThemedView>

        {/* Action Buttons */}
        <ThemedView style={styles.buttonSection}>
          <TouchableOpacity style={styles.calculateButton} onPress={calculateAverage}>
            <ThemedText style={styles.calculateButtonText}>
              Tính Điểm Trung Bình
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.resetButton} onPress={resetForm}>
            <ThemedText style={styles.resetButtonText}>🔄 Nhập Lại</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Result Section */}
        {showResult && average !== null && gradeInfo && (
          <ThemedView style={styles.resultSection}>
            <View style={[styles.resultCard, { borderColor: gradeInfo.color }]}>
              <ThemedText style={styles.resultTitle}>Kết Quả</ThemedText>
              
              <View style={styles.scoreBreakdown}>
                <ThemedText style={styles.scoreItem}>Toán: {mathScore}</ThemedText>
                <ThemedText style={styles.scoreItem}>Lý: {physicsScore}</ThemedText>
                <ThemedText style={styles.scoreItem}>Hóa: {chemistryScore}</ThemedText>
              </View>

              <View style={styles.averageContainer}>
                <ThemedText style={styles.averageLabel}>Điểm Trung Bình:</ThemedText>
                <ThemedText style={[styles.averageScore, { color: gradeInfo.color }]}>
                  {average.toFixed(2)}
                </ThemedText>
              </View>

              <View style={[styles.gradeContainer, { backgroundColor: gradeInfo.color + '20' }]}>
                <ThemedText style={styles.gradeEmoji}>{gradeInfo.emoji}</ThemedText>
                <ThemedText style={[styles.gradeText, { color: gradeInfo.color }]}>
                  {gradeInfo.grade}
                </ThemedText>
              </View>

              <ThemedText style={styles.encouragement}>
                {average >= 8 ? 'Xuất sắc! Tiếp tục phát huy!' : 
                 average >= 6.5 ? 'Tốt lắm! Hãy cố gắng thêm!' : 
                 'Cần cố gắng hơn nữa nhé!'}
              </ThemedText>
            </View>
          </ThemedView>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  headerSubtitle: {
    textAlign: 'center',
    opacity: 0.7,
    fontSize: 16,
  },
  formSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    opacity: 0.8,
  },
  textInput: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '500',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonSection: {
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 30,
  },
  calculateButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  calculateButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  resetButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  resetButtonText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: '600',
  },
  resultSection: {
    paddingHorizontal: 20,
  },
  resultCard: {
    borderWidth: 3,
    borderRadius: 20,
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  scoreBreakdown: {
    marginBottom: 20,
    gap: 8,
  },
  scoreItem: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    opacity: 0.8,
  },
  averageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    gap: 8,
  },
  averageLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  averageScore: {
    fontSize: 32,
    fontWeight: '800',
  },
  gradeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginBottom: 16,
    gap: 8,
  },
  gradeEmoji: {
    fontSize: 24,
  },
  gradeText: {
    fontSize: 20,
    fontWeight: '700',
  },
  encouragement: {
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
    opacity: 0.8,
  },
});