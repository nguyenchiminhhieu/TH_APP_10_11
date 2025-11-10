import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { Alert, Image, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';

export type PersonalCardProps = {
  avatar: any; // Image source
  fullName: string;
  profession: string;
  email?: string;
  phoneNumber?: string;
  lightColor?: string;
  darkColor?: string;
};

export function PersonalCard({
  avatar,
  fullName,
  profession,
  email,
  phoneNumber,
  lightColor,
  darkColor,
}: PersonalCardProps) {
  const cardBackgroundColor = useThemeColor(
    { light: lightColor || '#ffffff', dark: darkColor || '#1a1a1a' },
    'background'
  );
  
  const shadowColor = useThemeColor(
    { light: '#000000', dark: '#ffffff' },
    'text'
  );

  const handleContactPress = () => {
    if (email && phoneNumber) {
      Alert.alert(
        '📞 Liên hệ với tôi',
        'Chọn cách thức liên hệ phù hợp:',
        [
          {
            text: '📧 Gửi Email',
            onPress: () => Linking.openURL(`mailto:${email}`),
          },
          {
            text: '📱 Gọi điện',
            onPress: () => Linking.openURL(`tel:${phoneNumber}`),
          },
          {
            text: '❌ Hủy',
            style: 'cancel',
          },
        ],
        { cancelable: true }
      );
    } else if (email) {
      Linking.openURL(`mailto:${email}`);
    } else if (phoneNumber) {
      Linking.openURL(`tel:${phoneNumber}`);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: cardBackgroundColor,
          shadowColor: shadowColor,
        },
      ]}
      onPress={handleContactPress}
      activeOpacity={0.8}
    >
      <View style={styles.cardContent}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <Image source={avatar} style={styles.avatar} />
          <View style={styles.avatarBorder} />
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>
          <ThemedText type="title" style={styles.fullName}>
            {fullName}
          </ThemedText>
          
          <ThemedText type="subtitle" style={styles.profession}>
            {profession}
          </ThemedText>

          <View style={styles.contactContainer}>
            {email && (
              <View style={styles.contactItem}>
                <ThemedText style={styles.contactLabel}>📧</ThemedText>
                <ThemedText style={styles.contactText} numberOfLines={1}>
                  {email}
                </ThemedText>
              </View>
            )}
            
            {phoneNumber && (
              <View style={styles.contactItem}>
                <ThemedText style={styles.contactLabel}>📱</ThemedText>
                <ThemedText style={styles.contactText}>
                  {phoneNumber}
                </ThemedText>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Tap indicator */}
      <View style={styles.tapIndicator}>
        <ThemedText style={styles.tapText}>Chạm để liên hệ</ThemedText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 24,
    margin: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  cardContent: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#ffffff',
  },
  avatarBorder: {
    position: 'absolute',
    top: -4,
    left: -4,
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    opacity: 0.3,
  },
  contentContainer: {
    alignItems: 'center',
    width: '100%',
  },
  fullName: {
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 28,
  },
  profession: {
    marginBottom: 20,
    textAlign: 'center',
    color: '#666666',
    fontSize: 18,
    fontWeight: '500',
  },
  contactContainer: {
    width: '100%',
    gap: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
  },
  contactLabel: {
    fontSize: 18,
    minWidth: 24,
  },
  contactText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  tapIndicator: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    alignItems: 'center',
  },
  tapText: {
    fontSize: 14,
    opacity: 0.6,
    fontStyle: 'italic',
  },
});