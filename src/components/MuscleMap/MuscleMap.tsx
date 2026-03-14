import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { MUSCLE_GROUPS } from '../../data/muscles';
import { MuscleGroup } from '../../types';
import { MuscleGroupButton } from './MuscleGroup';
import { Colors } from '../../theme/colors';

interface Props {
  onMuscleSelect: (muscle: MuscleGroup) => void;
  selectedMuscleId?: string;
}

export const MuscleMap: React.FC<Props> = ({ onMuscleSelect, selectedMuscleId }) => {
  const frontMuscles = MUSCLE_GROUPS.filter((m) =>
    ['chest', 'shoulders', 'biceps', 'core', 'quadriceps'].includes(m.id)
  );
  const backMuscles = MUSCLE_GROUPS.filter((m) =>
    ['back', 'triceps', 'glutes', 'hamstrings', 'calves'].includes(m.id)
  );

  return (
    <View style={styles.container}>
      {/* Placeholder body silhouette — replace with real SVG in production */}
      <View style={styles.silhouetteContainer}>
        <View style={styles.silhouette}>
          <Text style={styles.silhouetteLabel}>Front</Text>
          <View style={styles.bodyFront}>
            {frontMuscles.map((m) => (
              <View
                key={m.id}
                style={[
                  styles.muscleZone,
                  { backgroundColor: m.color + (selectedMuscleId === m.id ? 'CC' : '44') },
                ]}
              />
            ))}
          </View>
        </View>
        <View style={styles.silhouette}>
          <Text style={styles.silhouetteLabel}>Back</Text>
          <View style={styles.bodyBack}>
            {backMuscles.map((m) => (
              <View
                key={m.id}
                style={[
                  styles.muscleZone,
                  { backgroundColor: m.color + (selectedMuscleId === m.id ? 'CC' : '44') },
                ]}
              />
            ))}
          </View>
        </View>
      </View>

      {/* Muscle group list */}
      <ScrollView
        style={styles.list}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Front</Text>
        {frontMuscles.map((muscle) => (
          <MuscleGroupButton
            key={muscle.id}
            muscle={muscle}
            isSelected={selectedMuscleId === muscle.id}
            onPress={onMuscleSelect}
          />
        ))}
        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Back</Text>
        {backMuscles.map((muscle) => (
          <MuscleGroupButton
            key={muscle.id}
            muscle={muscle}
            isSelected={selectedMuscleId === muscle.id}
            onPress={onMuscleSelect}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  silhouetteContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    marginBottom: 16,
  },
  silhouette: {
    alignItems: 'center',
  },
  silhouetteLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  bodyFront: {
    width: 80,
    height: 160,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'column',
  },
  bodyBack: {
    width: 80,
    height: 160,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'column',
  },
  muscleZone: {
    flex: 1,
    margin: 1,
    borderRadius: 4,
  },
  list: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
});
