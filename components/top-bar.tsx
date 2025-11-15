import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { ThemedText } from './themed-text';
import { IconSymbol } from './ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';

interface TopBarProps {
  title?: string;
  showProfile?: boolean;
  onProfilePress?: () => void;
}

export function TopBar({ title, showProfile = true, onProfilePress }: TopBarProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const handleProfilePress = () => {
    if (onProfilePress) {
      onProfilePress();
    } else {
      router.push('/(tabs)/profile');
    }
  };

  return (
    <View style={[styles.container, {
      backgroundColor: isDark ? 'rgba(26, 26, 46, 0.95)' : 'rgba(255, 255, 255, 0.95)',
      borderBottomColor: isDark ? '#2d4059' : '#f0f0f0',
    }]}>
      <View style={styles.content}>
        {/* Left side - Logo/Title */}
        <View style={styles.leftSection}>
          <View style={styles.logoContainer}>
            <IconSymbol name="heart.fill" size={24} color="#667eea" />
          </View>
          {title && (
            <ThemedText style={styles.title}>{title}</ThemedText>
          )}
        </View>

        {/* Right side - Profile Button */}
        {showProfile && (
          <TouchableOpacity
            style={[styles.profileButton, {
              backgroundColor: isDark ? '#2d4059' : '#f5f5f5'
            }]}
            onPress={handleProfilePress}
          >
            <IconSymbol name="person.fill" size={20} color="#667eea" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
});
