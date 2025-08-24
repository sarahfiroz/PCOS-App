export const workoutPlansData = {
  strength: {
    title: 'PCOS Strength Training',
    description: 'Build muscle and improve insulin sensitivity',
    duration: '45-60 min',
    frequency: '3-4 times/week',
    difficulty: 'Intermediate',
    focus: ['Muscle building', 'Insulin sensitivity', 'Metabolism boost'],
    exercises: [
      { name: 'Squats', sets: 3, reps: '12-15', rest: '60s' },
      { name: 'Deadlifts', sets: 3, reps: '10-12', rest: '90s' },
      { name: 'Push-ups', sets: 3, reps: '8-12', rest: '60s' },
      { name: 'Rows', sets: 3, reps: '10-12', rest: '60s' },
      { name: 'Lunges', sets: 3, reps: '12 each leg', rest: '60s' },
      { name: 'Plank', sets: 3, reps: '30-60s', rest: '45s' }
    ]
  },
  cardio: {
    title: 'HIIT for PCOS',
    description: 'High-intensity intervals to boost metabolism',
    duration: '20-30 min',
    frequency: '2-3 times/week',
    difficulty: 'Intermediate',
    focus: ['Fat burning', 'Cardiovascular health', 'Time efficient'],
    exercises: [
      { name: 'Burpees', sets: 4, reps: '30s on, 30s rest', rest: '30s' },
      { name: 'Mountain Climbers', sets: 4, reps: '30s on, 30s rest', rest: '30s' },
      { name: 'Jump Squats', sets: 4, reps: '30s on, 30s rest', rest: '30s' },
      { name: 'High Knees', sets: 4, reps: '30s on, 30s rest', rest: '30s' },
      { name: 'Push-up Jacks', sets: 4, reps: '30s on, 30s rest', rest: '30s' },
      { name: 'Cool down walk', sets: 1, reps: '5 min', rest: '' }
    ]
  },
  yoga: {
    title: 'Restorative Yoga for PCOS',
    description: 'Reduce stress and support hormonal balance',
    duration: '30-45 min',
    frequency: 'Daily',
    difficulty: 'Beginner',
    focus: ['Stress reduction', 'Flexibility', 'Hormonal balance'],
    exercises: [
      { name: 'Child\'s Pose', sets: 1, reps: '2 min', rest: '' },
      { name: 'Cat-Cow Stretch', sets: 1, reps: '10 rounds', rest: '' },
      { name: 'Downward Dog', sets: 1, reps: '1 min', rest: '' },
      { name: 'Warrior II', sets: 1, reps: '1 min each side', rest: '' },
      { name: 'Bridge Pose', sets: 3, reps: '30s hold', rest: '15s' },
      { name: 'Savasana', sets: 1, reps: '5-10 min', rest: '' }
    ]
  }
};

export const weeklyScheduleData = [
  { day: 'Monday', workout: 'PCOS Strength Training', completed: true },
  { day: 'Tuesday', workout: 'Restorative Yoga', completed: true },
  { day: 'Wednesday', workout: 'HIIT for PCOS', completed: false },
  { day: 'Thursday', workout: 'PCOS Strength Training', completed: false },
  { day: 'Friday', workout: 'Restorative Yoga', completed: false },
  { day: 'Saturday', workout: 'HIIT for PCOS', completed: false },
  { day: 'Sunday', workout: 'Rest Day', completed: true }
];

export const progressData = {
  weeklyGoal: 4,
  completed: 2,
  streak: 5,
  totalWorkouts: 28
};

export const pcosWorkoutBenefits = {
  strength: [
    '• Improves insulin sensitivity by up to 25%',
    '• Increases muscle mass and metabolism',
    '• Helps regulate hormone levels'
  ],
  cardio: [
    '• Burns calories efficiently in short time',
    '• Improves cardiovascular health',
    '• Boosts mood and energy levels'
  ],
  yoga: [
    '• Reduces cortisol and stress hormones',
    '• Improves sleep quality',
    '• Supports emotional well-being'
  ]
};

export const equipmentNeeded = {
  strength: [
    '• Dumbbells (adjustable recommended)',
    '• Exercise mat',
    '• Optional: Resistance bands'
  ],
  cardio: [
    '• Exercise mat',
    '• Water bottle',
    '• No equipment needed!'
  ],
  yoga: [
    '• Yoga mat',
    '• Optional: Yoga blocks',
    '• Comfortable clothing'
  ]
};