import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Colors } from '../theme/colors';
import { Workout } from '../types';
import { WorkoutCard } from '../components/WorkoutCard';

// Sample workout history for demonstration
const SAMPLE_WORKOUTS: Workout[] = [
  {
    id: '1',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    name: 'Push Day',
    durationMinutes: 55,
    exercises: [
      {
        exerciseId: 'bench-press',
        sets: [
          { reps: 10, weight: 60, completed: true },
          { reps: 8, weight: 65, completed: true },
          { reps: 6, weight: 70, completed: true },
        ],
      },
      {
        exerciseId: 'overhead-press',
        sets: [
          { reps: 10, weight: 40, completed: true },
          { reps: 8, weight: 45, completed: true },
        ],
      },
      {
        exerciseId: 'cable-fly',
        sets: [
          { reps: 15, weight: 15, completed: true },
          { reps: 12, weight: 17.5, completed: true },
          { reps: 12, weight: 17.5, completed: true },
        ],
      },
    ],
  },
  {
    id: '2',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    name: 'Pull Day',
    durationMinutes: 60,
    exercises: [
      {
        exerciseId: 'pull-up',
        sets: [
          { reps: 10, completed: true },
          { reps: 8, completed: true },
          { reps: 7, completed: true },
        ],
      },
      {
        exerciseId: 'bent-over-row',
        sets: [
          { reps: 10, weight: 70, completed: true },
          { reps: 8, weight: 75, completed: true },
        ],
      },
      {
        exerciseId: 'barbell-curl',
        sets: [
          { reps: 12, weight: 30, completed: true },
          { reps: 10, weight: 32.5, completed: true },
          { reps: 10, weight: 32.5, completed: true },
        ],
      },
    ],
  },
];

export const WorkoutScreen: React.FC = () => {
  const [workouts] = useState<Workout[]>(SAMPLE_WORKOUTS);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Workouts</Text>
            <Text style={styles.subtitle}>训练记录</Text>
          </View>
          <TouchableOpacity style={styles.newButton} activeOpacity={0.8}>
            <Text style={styles.newButtonText}>+ New</Text>
          </TouchableOpacity>
        </View>

        {workouts.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🏋️</Text>
            <Text style={styles.emptyTitle}>No workouts yet</Text>
            <Text style={styles.emptySubtitle}>Start your first workout to track progress</Text>
            <TouchableOpacity style={styles.startButton} activeOpacity={0.85}>
              <Text style={styles.startButtonText}>Start Workout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>Recent Workouts</Text>
            {workouts.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))}
            <View style={styles.bottomPad} />
          </ScrollView>
        )}
      </View>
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
    alignItems: 'flex-end',
    paddingTop: 24,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  newButton: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  newButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingHorizontal: 32,
    paddingVertical: 14,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  bottomPad: {
    height: 24,
  },
});
