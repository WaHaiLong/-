import { MuscleGroup } from '../types';

export const MUSCLE_GROUPS: MuscleGroup[] = [
  {
    id: 'chest',
    name: 'Chest',
    chineseName: '胸肌',
    description:
      'The pectoralis major is the primary chest muscle, responsible for horizontal adduction, flexion, and internal rotation of the arm. Well-developed chest muscles contribute to upper body strength and aesthetics.',
    exercises: ['bench-press', 'push-up', 'cable-fly', 'dumbbell-fly', 'incline-press'],
    color: '#FF6B35',
  },
  {
    id: 'back',
    name: 'Back',
    chineseName: '背肌',
    description:
      'The back comprises the latissimus dorsi, rhomboids, trapezius, and erector spinae. Strong back muscles improve posture, support the spine, and are essential for pulling movements.',
    exercises: ['pull-up', 'lat-pulldown', 'bent-over-row', 'deadlift', 'seated-row'],
    color: '#4ECDC4',
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    chineseName: '肩膀',
    description:
      'The deltoid muscle has three heads: anterior, lateral, and posterior. Strong shoulders provide stability and are crucial for overhead pressing and reaching movements.',
    exercises: ['overhead-press', 'lateral-raise', 'front-raise', 'face-pull', 'arnold-press'],
    color: '#45B7D1',
  },
  {
    id: 'biceps',
    name: 'Biceps',
    chineseName: '二头肌',
    description:
      'The biceps brachii is responsible for elbow flexion and forearm supination. It consists of a long head and short head, both contributing to arm strength and aesthetics.',
    exercises: ['barbell-curl', 'dumbbell-curl', 'hammer-curl', 'preacher-curl', 'cable-curl'],
    color: '#96CEB4',
  },
  {
    id: 'triceps',
    name: 'Triceps',
    chineseName: '三头肌',
    description:
      'The triceps brachii makes up roughly two-thirds of the upper arm. It extends the elbow and is involved in all pressing movements. Consists of long, lateral, and medial heads.',
    exercises: ['tricep-dip', 'skull-crusher', 'cable-pushdown', 'overhead-extension', 'close-grip-bench'],
    color: '#A8E6CF',
  },
  {
    id: 'core',
    name: 'Core / Abs',
    chineseName: '核心/腹肌',
    description:
      'The core includes the rectus abdominis, obliques, and transverse abdominis. A strong core stabilizes the spine, improves athletic performance, and contributes to overall functional strength.',
    exercises: ['plank', 'crunch', 'leg-raise', 'russian-twist', 'ab-wheel'],
    color: '#FFEAA7',
  },
  {
    id: 'quadriceps',
    name: 'Quadriceps',
    chineseName: '股四头肌',
    description:
      'The quadriceps are four muscles on the front of the thigh responsible for knee extension. They are heavily engaged during squats, lunges, and running.',
    exercises: ['squat', 'leg-press', 'lunge', 'leg-extension', 'front-squat'],
    color: '#DDA0DD',
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    chineseName: '腘绳肌',
    description:
      'The hamstrings are three muscles on the back of the thigh responsible for knee flexion and hip extension. They are crucial for running, jumping, and deadlifting.',
    exercises: ['deadlift', 'romanian-deadlift', 'leg-curl', 'good-morning', 'nordic-curl'],
    color: '#C8A2C8',
  },
  {
    id: 'glutes',
    name: 'Glutes',
    chineseName: '臀肌',
    description:
      'The gluteus maximus is the largest muscle in the body, responsible for hip extension and external rotation. Strong glutes improve posture, athletic performance, and protect the lower back.',
    exercises: ['hip-thrust', 'squat', 'deadlift', 'glute-bridge', 'cable-kickback'],
    color: '#F0A500',
  },
  {
    id: 'calves',
    name: 'Calves',
    chineseName: '小腿',
    description:
      'The calves consist of the gastrocnemius and soleus muscles. They are responsible for plantar flexion (pointing the foot downward) and are essential for walking, running, and jumping.',
    exercises: ['standing-calf-raise', 'seated-calf-raise', 'donkey-calf-raise'],
    color: '#98D8C8',
  },
];

export const getMuscleById = (id: string): MuscleGroup | undefined =>
  MUSCLE_GROUPS.find((m) => m.id === id);
