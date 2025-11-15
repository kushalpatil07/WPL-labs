import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { TopBar } from '@/components/top-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Mock data - will be replaced with actual data later
  const dailyCalories = 1450;
  const targetCalories = 2000;
  const protein = 85;
  const carbs = 160;
  const fat = 45;

  const caloriePercentage = (dailyCalories / targetCalories) * 100;

  return (
    <ThemedView style={styles.container}>
      <TopBar title="NutriTrack" />
      <LinearGradient
        colors={isDark ? ['#1a1a2e', '#16213e'] : ['#e3f2fd', '#bbdefb']}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <ThemedText style={styles.greeting}>Hello!</ThemedText>
              <ThemedText style={styles.date}>
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric'
                })}
              </ThemedText>
            </View>
          </View>

          {/* Calorie Card */}
          <View style={[styles.card, styles.calorieCard]}>
            <LinearGradient
              colors={isDark ? ['#2d4059', '#1a2842'] : ['#667eea', '#764ba2']}
              style={styles.cardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <ThemedText style={styles.calorieLabel}>Daily Calories</ThemedText>
              <ThemedText style={styles.calorieValue}>
                {dailyCalories} / {targetCalories}
              </ThemedText>

              {/* Progress Bar */}
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    { width: `${Math.min(caloriePercentage, 100)}%` }
                  ]}
                />
              </View>

              <ThemedText style={styles.calorieRemaining}>
                {targetCalories - dailyCalories} calories remaining
              </ThemedText>
            </LinearGradient>
          </View>

          {/* Macros Grid */}
          <View style={styles.macrosContainer}>
            <ThemedText style={styles.sectionTitle}>Today's Macros</ThemedText>
            <View style={styles.macrosGrid}>
              <View style={[styles.macroCard, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
                <IconSymbol name="flame.fill" size={32} color="#ff6b6b" />
                <ThemedText style={styles.macroValue}>{protein}g</ThemedText>
                <ThemedText style={styles.macroLabel}>Protein</ThemedText>
              </View>

              <View style={[styles.macroCard, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
                <IconSymbol name="leaf.fill" size={32} color="#51cf66" />
                <ThemedText style={styles.macroValue}>{carbs}g</ThemedText>
                <ThemedText style={styles.macroLabel}>Carbs</ThemedText>
              </View>

              <View style={[styles.macroCard, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
                <IconSymbol name="drop.fill" size={32} color="#ffd43b" />
                <ThemedText style={styles.macroValue}>{fat}g</ThemedText>
                <ThemedText style={styles.macroLabel}>Fat</ThemedText>
              </View>
            </View>
          </View>

          {/* Recent Meals */}
          <View style={styles.mealsContainer}>
            <ThemedText style={styles.sectionTitle}>Recent Meals</ThemedText>
            <View style={[styles.emptyState, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
              <IconSymbol name="fork.knife" size={48} color={isDark ? '#666' : '#ccc'} />
              <ThemedText style={styles.emptyText}>No meals logged yet</ThemedText>
              <ThemedText style={styles.emptySubtext}>
                Tap the + button to add your first meal
              </ThemedText>
            </View>
          </View>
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
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    opacity: 0.7,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  calorieCard: {
    height: 200,
  },
  cardGradient: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  calorieLabel: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 8,
  },
  calorieValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  calorieRemaining: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  macrosContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  macrosGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  macroCard: {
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
  macroValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
  },
  macroLabel: {
    fontSize: 14,
    opacity: 0.7,
  },
  mealsContainer: {
    marginBottom: 24,
  },
  emptyState: {
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
  },
});
