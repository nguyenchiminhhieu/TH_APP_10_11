import React, { useState } from 'react';
import {
    Animated,
    Dimensions,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const { width, height } = Dimensions.get('window');

export default function ColorChangerScreen() {
  // Danh sách các màu đẹp
  const colors = [
    '#FF6B6B', // Đỏ coral
    '#4ECDC4', // Xanh ngọc
    '#45B7D1', // Xanh dương
    '#96CEB4', // Xanh lá nhạt
    '#FFEAA7', // Vàng nhạt
    '#DDA0DD', // Tím hoa oải hương
    '#FFB347', // Cam nhạt
    '#FF69B4', // Hồng neon
    '#87CEEB', // Xanh trời
    '#98FB98', // Xanh lá mint
    '#F0E68C', // Vàng khaki
    '#FFB6C1', // Hồng nhạt
    '#20B2AA', // Xanh ngọc đậm
    '#FFA07A', // Cam salmon
    '#BA55D3', // Tím orchid
  ];

  const [currentColor, setCurrentColor] = useState('#FF6B6B');
  const [animatedValue] = useState(new Animated.Value(1));
  const [colorHistory, setColorHistory] = useState<string[]>(['#FF6B6B']);

  const getRandomColor = () => {
    let newColor;
    do {
      newColor = colors[Math.floor(Math.random() * colors.length)];
    } while (newColor === currentColor); // Đảm bảo màu mới khác màu hiện tại
    return newColor;
  };

  const changeColor = () => {
    const newColor = getRandomColor();
    
    // Animation hiệu ứng pulse khi đổi màu
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setCurrentColor(newColor);
    
    // Thêm màu mới vào lịch sử (giới hạn 5 màu gần nhất)
    setColorHistory(prev => {
      const newHistory = [newColor, ...prev.filter(color => color !== newColor)];
      return newHistory.slice(0, 5);
    });
  };

  const getColorName = (hexColor: string) => {
    const colorNames: { [key: string]: string } = {
      '#FF6B6B': 'Đỏ Coral',
      '#4ECDC4': 'Xanh Ngọc',
      '#45B7D1': 'Xanh Dương',
      '#96CEB4': 'Xanh Lá Nhạt',
      '#FFEAA7': 'Vàng Nhạt',
      '#DDA0DD': 'Tím Hoa Oải Hương',
      '#FFB347': 'Cam Nhạt',
      '#FF69B4': 'Hồng Neon',
      '#87CEEB': 'Xanh Trời',
      '#98FB98': 'Xanh Lá Mint',
      '#F0E68C': 'Vàng Khaki',
      '#FFB6C1': 'Hồng Nhạt',
      '#20B2AA': 'Xanh Ngọc Đậm',
      '#FFA07A': 'Cam Salmon',
      '#BA55D3': 'Tím Orchid',
    };
    return colorNames[hexColor] || 'Màu Đẹp';
  };

  // Tính màu text tương phản
  const getContrastColor = (hexColor: string) => {
    // Chuyển hex sang RGB
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    
    // Tính độ sáng
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    
    // Trả về màu text phù hợp
    return brightness > 128 ? '#000000' : '#FFFFFF';
  };

  const textColor = getContrastColor(currentColor);

  return (
    <View style={[styles.container, { backgroundColor: currentColor }]}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={[styles.title, { color: textColor }]}>
          Đổi Màu Nền
        </ThemedText>
        
        <ThemedText style={[styles.subtitle, { color: textColor }]}>
          Nhấn nút để thay đổi màu nền ngẫu nhiên
        </ThemedText>

        {/* Khối màu hiển thị */}
        <Animated.View 
          style={[
            styles.colorBlock,
            { 
              backgroundColor: currentColor,
              transform: [{ scale: animatedValue }],
              borderColor: textColor,
            }
          ]}
        >
          <View style={styles.colorInfo}>
            <ThemedText style={[styles.colorName, { color: textColor }]}>
              {getColorName(currentColor)}
            </ThemedText>
            <ThemedText style={[styles.colorCode, { color: textColor }]}>
              {currentColor}
            </ThemedText>
          </View>
          
          {/* Hiệu ứng trang trí */}
          <View style={[styles.decorativeCircle, { backgroundColor: textColor + '20' }]} />
          <View style={[styles.decorativeCircle2, { backgroundColor: textColor + '15' }]} />
        </Animated.View>

        {/* Nút đổi màu */}
        <TouchableOpacity 
          style={[
            styles.changeButton,
            { 
              backgroundColor: textColor,
              shadowColor: textColor,
            }
          ]} 
          onPress={changeColor}
          activeOpacity={0.8}
        >
          <ThemedText style={[styles.buttonText, { color: currentColor }]}>
            Đổi Màu Ngẫu Nhiên
          </ThemedText>
        </TouchableOpacity>

        {/* Lịch sử màu */}
        {colorHistory.length > 1 && (
          <View style={styles.historyContainer}>
            <ThemedText style={[styles.historyTitle, { color: textColor }]}>
              Lịch sử màu đã chọn gần đây
            </ThemedText>
            <View style={styles.historyColors}>
              {colorHistory.slice(1, 5).map((color, index) => (
                <TouchableOpacity
                  key={`${color}-${index}`}
                  style={[
                    styles.historyColorDot,
                    { 
                      backgroundColor: color,
                      borderColor: textColor,
                    }
                  ]}
                  onPress={() => {
                    setCurrentColor(color);
                    setColorHistory(prev => {
                      const newHistory = [color, ...prev.filter(c => c !== color)];
                      return newHistory.slice(0, 5);
                    });
                  }}
                />
              ))}
            </View>
          </View>
        )}

        {/* Thông tin bổ sung */}
        <View style={styles.infoContainer}>
          <ThemedText style={[styles.infoText, { color: textColor }]}>
             Mỗi lần nhấn sẽ tạo ra một màu mới!
          </ThemedText>
          <ThemedText style={[styles.infoText, { color: textColor }]}>
            Có {colors.length} màu hiện tại
          </ThemedText>
        </View>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 16,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    textShadowColor: 'rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.8,
    fontWeight: '500',
  },
  colorBlock: {
    width: width * 0.8,
    height: 200,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 3,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  colorInfo: {
    alignItems: 'center',
    zIndex: 2,
  },
  decorativeCircle: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    top: -20,
    right: -20,
  },
  decorativeCircle2: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    bottom: -15,
    left: -15,
  },
  colorName: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  colorCode: {
    fontSize: 18,
    fontWeight: '500',
    opacity: 0.8,
    fontFamily: 'monospace',
  },
  changeButton: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    marginBottom: 40,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    minWidth: 200,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  historyContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    opacity: 0.8,
  },
  historyColors: {
    flexDirection: 'row',
    gap: 12,
  },
  historyColorDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  infoContainer: {
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    fontStyle: 'italic',
  },
});