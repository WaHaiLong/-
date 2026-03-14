import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Exercise } from '../types';
import { Colors } from '../theme/colors';

interface Props {
  exercises: Exercise[];
  onExercisePress?: (exercise: Exercise) => void;
}

const difficultyColor: Record<Exercise['difficulty'], string> = {
  beginner: Colors.beginner,
  intermediate: Colors.intermediate,
  advanced: Colors.advanced,
};

const ExerciseItem: React.FC<{ exercise: Exercise; onPress?: (e: Exercise) => void }> = ({
  exercise,
  onPress,
}) => (
  <TouchableOpacity
    style={styles.item}
    onPress={() => onPress?.(exercise)}
    activeOpacity={0.75}
  >
    <View style={styles.itemContent}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemName}>{exercise.name}</Text>
        <View
          style={[
            styles.difficultyBadge,
            { backgroundColor: difficultyColor[exercise.difficulty] + '22' },
          ]}
        >
          <Text
            style={[
              styles.difficultyText,
              { color: difficultyColor[exercise.difficulty] },
            ]}
          >
            {exercise.difficulty}
          </Text>
        </View>
      </View>
      <Text style={styles.chineseName}>{exercise.chineseName}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {exercise.description}
      </Text>
      {exercise.equipment.length > 0 && (
        <View style={styles.equipmentRow}>
          {exercise.equipment.map((eq, i) => (
            <View key={i} style={styles.equipmentTag}>
              <Text style={styles.equipmentText}>{eq}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  </TouchableOpacity>
);

export const ExerciseList: React.FC<Props> = ({ exercises, onExercisePress }) => {
  if (exercises.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No exercises found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={exercises}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ExerciseItem exercise={item} onPress={onExercisePress} />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingBottom: 20,
  },
  item: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  itemContent: {
    padding: 14,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    flex: 1,
  },
  chineseName: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 8,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 8,
  },
  equipmentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  equipmentTag: {
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  equipmentText: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textMuted,
  },
});
