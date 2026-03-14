import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Colors } from '../theme/colors';
import { MUSCLE_GROUPS } from '../data/muscles';
import { EXERCISES } from '../data/exercises';

export const HomeScreen: React.FC = () => {
  const today = new Date().toLocaleDateString('zh-CN', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const featuredMuscles = MUSCLE_GROUPS.slice(0, 4);
  const featuredExercises = EXERCISES.slice(0, 3);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>
            <Text style={styles.date}>{today}</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={styles.streakText}>3</Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Workouts{'\n'}This Week</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{EXERCISES.length}</Text>
            <Text style={styles.statLabel}>Exercises{'\n'}Available</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{MUSCLE_GROUPS.length}</Text>
            <Text style={styles.statLabel}>Muscle{'\n'}Groups</Text>
          </View>
        </View>

        {/* Start Workout CTA */}
        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.85}>
          <Text style={styles.ctaText}>+ Start Today's Workout</Text>
        </TouchableOpacity>

        {/* Muscle Groups */}
        <Text style={styles.sectionTitle}>Muscle Groups</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {featuredMuscles.map((muscle) => (
            <View
              key={muscle.id}
              style={[styles.muscleChip, { borderColor: muscle.color }]}
            >
              <View style={[styles.chipDot, { backgroundColor: muscle.color }]} />
              <Text style={styles.chipText}>{muscle.name}</Text>
              <Text style={styles.chipSub}>{muscle.chineseName}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Featured Exercises */}
        <Text style={styles.sectionTitle}>Featured Exercises</Text>
        {featuredExercises.map((exercise) => (
          <TouchableOpacity key={exercise.id} style={styles.exerciseRow} activeOpacity={0.75}>
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.exerciseChinese}>{exercise.chineseName}</Text>
            </View>
            <View style={styles.difficultyTag}>
              <Text style={styles.difficultyText}>{exercise.difficulty}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 24,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  date: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  streakBadge: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  streakEmoji: {
    fontSize: 18,
  },
  streakText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 15,
  },
  ctaButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 28,
  },
  ctaText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  horizontalScroll: {
    marginBottom: 24,
  },
  muscleChip: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 14,
    marginRight: 10,
    width: 110,
    alignItems: 'center',
  },
  chipDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 6,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  chipSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  exerciseChinese: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  difficultyTag: {
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 12,
    color: Colors.textMuted,
    textTransform: 'capitalize',
  },
  bottomPad: {
    height: 24,
  },
});
