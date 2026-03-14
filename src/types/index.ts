export interface MuscleGroup {
  id: string;
  name: string;
  chineseName: string;
  description: string;
  exercises: string[]; // exercise IDs
  svgPath?: string;    // SVG path data for the muscle map
  color: string;       // highlight color on the map
}

export interface Exercise {
  id: string;
  name: string;
  chineseName: string;
  primaryMuscles: string[];  // muscle group IDs
  secondaryMuscles: string[]; // muscle group IDs
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
  videoUrl?: string;
}

export interface WorkoutSet {
  reps?: number;
  weight?: number;  // kg
  duration?: number; // seconds (for timed exercises)
  completed: boolean;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: WorkoutSet[];
  notes?: string;
}

export interface Workout {
  id: string;
  date: string; // ISO date string
  name: string;
  exercises: WorkoutExercise[];
  durationMinutes?: number;
  notes?: string;
}

export interface UserProfile {
  name: string;
  age?: number;
  height?: number; // cm
  weight?: number; // kg
  fitnessGoal?: 'strength' | 'hypertrophy' | 'endurance' | 'weight_loss';
  workoutHistory: Workout[];
}

export type RootTabParamList = {
  Home: undefined;
  MuscleMap: undefined;
  Workout: undefined;
  Profile: undefined;
};

export type MuscleMapStackParamList = {
  Map: undefined;
  MuscleDetail: { muscleId: string };
  ExerciseDetail: { exerciseId: string };
};
