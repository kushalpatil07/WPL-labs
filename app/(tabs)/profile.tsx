import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { TopBar } from '@/components/top-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const settingsItems = [
    {
      icon: 'person.fill',
      title: 'Personal Info',
      subtitle: 'Edit your profile details',
    },
    {
      icon: 'target',
      title: 'Goals',
      subtitle: 'Set your calorie and macro targets',
    },
    {
      icon: 'bell.fill',
      title: 'Notifications',
      subtitle: 'Manage notification preferences',
    },
    {
      icon: 'chart.bar.fill',
      title: 'Statistics',
      subtitle: 'View your progress over time',
    },
    {
      icon: 'info.circle.fill',
      title: 'About',
      subtitle: 'App version and information',
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <TopBar title="Profile" showProfile={false} />
      <LinearGradient
        colors={isDark ? ['#1a1a2e', '#16213e'] : ['#e3f2fd', '#bbdefb']}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <View style={[styles.avatarContainer, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
              <IconSymbol name="person.fill" size={64} color="#667eea" />
            </View>
            <ThemedText style={styles.userName}>User Name</ThemedText>
            <ThemedText style={styles.userEmail}>user@example.com</ThemedText>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
              <ThemedText style={styles.statValue}>12</ThemedText>
              <ThemedText style={styles.statLabel}>Days Active</ThemedText>
            </View>
            <View style={[styles.statCard, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
              <ThemedText style={styles.statValue}>48</ThemedText>
              <ThemedText style={styles.statLabel}>Meals Logged</ThemedText>
            </View>
          </View>

          {/* Settings List */}
          <View style={styles.settingsContainer}>
            <ThemedText style={styles.sectionTitle}>Settings</ThemedText>
            {settingsItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.settingsItem, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}
              >
                <View style={styles.settingsIcon}>
                  <IconSymbol name={item.icon} size={24} color="#667eea" />
                </View>
                <View style={styles.settingsContent}>
                  <ThemedText style={styles.settingsTitle}>{item.title}</ThemedText>
                  <ThemedText style={styles.settingsSubtitle}>{item.subtitle}</ThemedText>
                </View>
                <IconSymbol name="chevron.right" size={20} color={isDark ? '#666' : '#ccc'} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton}>
            <LinearGradient
              colors={['#ff6b6b', '#ee5a6f']}
              style={styles.logoutGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <IconSymbol name="arrow.right.square.fill" size={24} color="#fff" />
              <ThemedText style={styles.logoutText}>Sign Out</ThemedText>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 120,
    paddingBottom: 100,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    opacity: 0.7,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
  },
  settingsContainer: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  settingsIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingsContent: {
    flex: 1,
  },
  settingsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingsSubtitle: {
    fontSize: 14,
    opacity: 0.6,
  },
  logoutButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 12,
  },
  logoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
