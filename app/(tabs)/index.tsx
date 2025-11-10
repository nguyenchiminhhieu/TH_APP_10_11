import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity
} from 'react-native';

import { PersonalCard } from '@/components/personal-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [fullName, setFullName] = useState('Nguyễn Văn A');
  const [profession, setProfession] = useState('Dev App');
  const [email, setEmail] = useState('nguyenvana@email.com');
  const [phoneNumber, setPhoneNumber] = useState('+84 123 456 789');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    if (!fullName.trim() || !profession.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ họ tên và nghề nghiệp');
      return;
    }
    Alert.alert('Thành công', 'Thông tin đã được cập nhật!');
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            Danh Thiếp Cá Nhân
          </ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            {isEditing ? 'Chỉnh sửa thông tin của bạn' : 'Thông tin liên hệ của tôi'}
          </ThemedText>
        </ThemedView>

        {!isEditing ? (
          // Display Mode
          <>
            <PersonalCard
              avatar={require('@/assets/images/bb.jpg')}
              fullName={fullName}
              profession={profession}
              email={email}
              phoneNumber={phoneNumber}
            />

            <ThemedView style={styles.buttonSection}>
              <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                <ThemedText style={styles.editButtonText}>Chỉnh Sửa Thông Tin</ThemedText>
              </TouchableOpacity>
            </ThemedView>

            <ThemedView style={styles.footer}>
              <ThemedText style={styles.footerText}>
                Chạm vào danh thiếp để xem thông tin liên hệ chi tiết
              </ThemedText>
            </ThemedView>
          </>
        ) : (
          // Edit Mode
          <>
            <ThemedView style={styles.formSection}>
              <ThemedView style={styles.inputGroup}>
                <ThemedText style={styles.inputLabel}>Họ và tên *</ThemedText>
                <TextInput
                  style={styles.textInput}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Nhập họ và tên"
                />
              </ThemedView>

              <ThemedView style={styles.inputGroup}>
                <ThemedText style={styles.inputLabel}>Nghề nghiệp *</ThemedText>
                <TextInput
                  style={styles.textInput}
                  value={profession}
                  onChangeText={setProfession}
                  placeholder="Nhập nghề nghiệp"
                />
              </ThemedView>

              <ThemedView style={styles.inputGroup}>
                <ThemedText style={styles.inputLabel}>Email</ThemedText>
                <TextInput
                  style={styles.textInput}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Nhập địa chỉ email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </ThemedView>

              <ThemedView style={styles.inputGroup}>
                <ThemedText style={styles.inputLabel}>Số điện thoại</ThemedText>
                <TextInput
                  style={styles.textInput}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholder="Nhập số điện thoại"
                  keyboardType="phone-pad"
                />
              </ThemedView>
            </ThemedView>

            <ThemedView style={styles.buttonSection}>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <ThemedText style={styles.saveButtonText}>Lưu </ThemedText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <ThemedText style={styles.cancelButtonText}>Hủy</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          </>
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
  buttonSection: {
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 20,
  },
  editButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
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
  editButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  formSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    opacity: 0.8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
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
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF3B30',
  },
  cancelButtonText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 20,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    opacity: 0.6,
    fontStyle: 'italic',
  },
});
