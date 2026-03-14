import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MuscleMap } from '../components/MuscleMap/MuscleMap';
import { ExerciseList } from '../components/ExerciseList';
import { MuscleGroup } from '../types';
import { getExercisesByMuscle } from '../data/exercises';
import { Colors } from '../theme/colors';

export const MuscleMapScreen: React.FC = () => {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | null>(null);

  const exercises = selectedMuscle ? getExercisesByMuscle(selectedMuscle.id) : [];

  const handleMuscleSelect = (muscle: MuscleGroup) => {
    setSelectedMuscle((prev) => (prev?.id === muscle.id ? null : muscle));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Muscle Map</Text>
          <Text style={styles.subtitle}>肌肉图谱</Text>
        </View>

        {selectedMuscle ? (
          // Detail view: selected muscle exercises
          <View style={styles.detailContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setSelectedMuscle(null)}
            >
              <Text style={styles.backText}>← Back to Map</Text>
            </TouchableOpacity>

            <View style={[styles.muscleHeader, { borderLeftColor: selectedMuscle.color }]}>
              <Text style={styles.muscleName}>{selectedMuscle.name}</Text>
              <Text style={styles.muscleChineseName}>{selectedMuscle.chineseName}</Text>
              <Text style={styles.muscleDescription}>{selectedMuscle.description}</Text>
            </View>

            <Text style={styles.exercisesTitle}>
              Exercises ({exercises.length})
            </Text>

            <ExerciseList exercises={exercises} />
          </View>
        ) : (
          // Map view
          <MuscleMap
            onMuscleSelect={handleMuscleSelect}
            selectedMuscleId={selectedMuscle ?? undefined}
          />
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
  detailContainer: {
    flex: 1,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '600',
  },
  muscleHeader: {
    borderLeftWidth: 4,
    paddingLeft: 12,
    marginBottom: 20,
    backgroundColor: Colors.surface,
    padding: 14,
    borderRadius: 12,
  },
  muscleName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  muscleChineseName: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  muscleDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  exercisesTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
});
