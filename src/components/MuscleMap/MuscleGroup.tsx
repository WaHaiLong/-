import React from 'react';
import { TouchableOpacity, StyleSheet, View, Text } from 'react-native';
import { MuscleGroup as MuscleGroupType } from '../../types';
import { Colors } from '../../theme/colors';

interface Props {
  muscle: MuscleGroupType;
  isSelected: boolean;
  onPress: (muscle: MuscleGroupType) => void;
}

export const MuscleGroupButton: React.FC<Props> = ({ muscle, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        { borderColor: muscle.color },
        isSelected && { backgroundColor: muscle.color + '33' },
      ]}
      onPress={() => onPress(muscle)}
      activeOpacity={0.7}
    >
      <View style={[styles.dot, { backgroundColor: muscle.color }]} />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{muscle.name}</Text>
        <Text style={styles.chineseName}>{muscle.chineseName}</Text>
      </View>
      {isSelected && (
        <View style={[styles.selectedBadge, { backgroundColor: muscle.color }]}>
          <Text style={styles.selectedText}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  chineseName: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  selectedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
