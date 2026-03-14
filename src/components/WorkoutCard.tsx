import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Workout } from '../types';
import { Colors } from '../theme/colors';
import { EXERCISES } from '../data/exercises';

interface Props {
  workout: Workout;
  onPress?: (workout: Workout) => void;
}

export const WorkoutCard: React.FC<Props> = ({ workout, onPress }) => {
  const exerciseCount = workout.exercises.length;
  const setCount = workout.exercises.reduce((sum, e) => sum + e.sets.length, 0);
  const completedSets = workout.exercises.reduce(
    (sum, e) => sum + e.sets.filter((s) => s.completed).length,
    0
  );

  const date = new Date(workout.date);
  const dateStr = date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(workout)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.name}>{workout.name}</Text>
        <Text style={styles.date}>{dateStr}</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{exerciseCount}</Text>
          <Text style={styles.statLabel}>Exercises</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{setCount}</Text>
          <Text style={styles.statLabel}>Sets</Text>
        </View>
        {workout.durationMinutes && (
          <>
            <View style={styles.divider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{workout.durationMinutes}</Text>
              <Text style={styles.statLabel}>Min</Text>
            </View>
          </>
        )}
      </View>

      {/* Exercise names */}
      <View style={styles.exerciseList}>
        {workout.exercises.slice(0, 3).map((we, index) => {
          const exercise = EXERCISES.find((e) => e.id === we.exerciseId);
          return (
            <Text key={index} style={styles.exerciseName} numberOfLines={1}>
              • {exercise?.name ?? we.exerciseId}
            </Text>
          );
        })}
        {workout.exercises.length > 3 && (
          <Text style={styles.moreExercises}>
            +{workout.exercises.length - 3} more
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    flex: 1,
  },
  date: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginLeft: 8,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 10,
    padding: 10,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.border,
  },
  exerciseList: {
    gap: 3,
  },
  exerciseName: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  moreExercises: {
    fontSize: 12,
    color: Colors.textMuted,
    fontStyle: 'italic',
    marginTop: 2,
  },
});
