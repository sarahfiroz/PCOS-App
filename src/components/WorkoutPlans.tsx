import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Clock, Flame, Target, Play, Pause, RotateCcw, Footprints, TrendingUp, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { StepCounter } from './StepCounter';
import { ProgressTracking } from './workout/ProgressTracking';

export function WorkoutPlans() {
  const [activeView, setActiveView] = useState<'plans' | 'stepCounter' | 'progress'>('plans');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const workoutPlans = [
    {
      id: 'hiit-pcos',
      title: 'PCOS HIIT Training',
      duration: '20 min',
      calories: 180,
      difficulty: 'Beginner',
      description: 'High-intensity interval training designed for PCOS management',
      exercises: ['Jumping Jacks', 'Mountain Climbers', 'Burpees', 'Squat Jumps'],
      benefits: ['Improves insulin sensitivity', 'Burns calories efficiently', 'Boosts metabolism'],
      color: 'from-pink-500 to-rose-600',
      icon: '🔥'
    },
    {
      id: 'strength-pcos',
      title: 'PCOS Strength Building',
      duration: '35 min',
      calories: 220,
      difficulty: 'Intermediate',
      description: 'Resistance training to build lean muscle and improve hormonal balance',
      exercises: ['Squats', 'Deadlifts', 'Push-ups', 'Planks'],
      benefits: ['Increases muscle mass', 'Improves bone density', 'Balances hormones'],
      color: 'from-purple-500 to-indigo-600',
      icon: '💪'
    },
    {
      id: 'yoga-pcos',
      title: 'PCOS Yoga & Flexibility',
      duration: '45 min',
      calories: 120,
      difficulty: 'Beginner',
      description: 'Gentle yoga flow to reduce stress and improve flexibility',
      exercises: ['Sun Salutations', 'Warrior Poses', 'Child\'s Pose', 'Meditation'],
      benefits: ['Reduces stress', 'Improves flexibility', 'Promotes mindfulness'],
      color: 'from-green-500 to-emerald-600',
      icon: '🧘‍♀️'
    },
    {
      id: 'cardio-pcos',
      title: 'Low-Impact Cardio',
      duration: '30 min',
      calories: 200,
      difficulty: 'Beginner',
      description: 'Joint-friendly cardio workout perfect for PCOS management',
      exercises: ['Walking', 'Swimming Motions', 'Cycling', 'Dancing'],
      benefits: ['Heart health', 'Low joint impact', 'Sustainable exercise'],
      color: 'from-blue-500 to-cyan-600',
      icon: '❤️'
    }
  ];

  const todaysStats = {
    workoutsCompleted: 1,
    totalMinutes: 25,
    caloriesBurned: 180,
    weeklyGoal: 150, // minutes per week
    weeklyProgress: 85 // minutes completed this week
  };

  if (activeView === 'stepCounter') {
    return <StepCounter onBack={() => setActiveView('plans')} />;
  }

  if (activeView === 'progress') {
    return <ProgressTracking onBack={() => setActiveView('plans')} />;
  }

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Dumbbell className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Workout Plans</h1>
        </div>
        <p className="text-gray-600">PCOS-friendly exercises designed for your wellness journey</p>
      </motion.div>

      {/* Quick Access Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-4"
      >
        <Button
          onClick={() => setActiveView('stepCounter')}
          className="h-16 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-2xl shadow-lg"
        >
          <div className="text-center">
            <Footprints className="w-6 h-6 mx-auto mb-1" />
            <span className="text-sm">Step Counter</span>
          </div>
        </Button>
        <Button 
          onClick={() => setActiveView('progress')}
          className="h-16 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-2xl shadow-lg"
        >
          <div className="text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-1" />
            <span className="text-sm">Progress</span>
          </div>
        </Button>
      </motion.div>

      {/* Today's Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg text-gray-800">Today's Activity</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">{todaysStats.workoutsCompleted}</div>
                <div className="text-xs text-gray-600">Workouts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{todaysStats.totalMinutes}</div>
                <div className="text-xs text-gray-600">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{todaysStats.caloriesBurned}</div>
                <div className="text-xs text-gray-600">Calories</div>
              </div>
            </div>
            
            {/* Weekly Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Weekly Goal Progress</span>
                <span className="font-semibold text-purple-600">
                  {todaysStats.weeklyProgress}/{todaysStats.weeklyGoal} min
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(todaysStats.weeklyProgress / todaysStats.weeklyGoal) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Workout Plans */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold text-gray-800">Recommended Workouts</h2>
        
        {workoutPlans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
          >
            <Card className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-md hover:shadow-lg transition-all duration-200">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-r ${plan.color} rounded-xl flex items-center justify-center shadow-md`}>
                      <span className="text-2xl">{plan.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{plan.title}</h3>
                      <p className="text-sm text-gray-600">{plan.description}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {plan.difficulty}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    {plan.duration}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Flame className="w-4 h-4" />
                    {plan.calories} cal
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Target className="w-4 h-4" />
                    {plan.exercises.length} moves
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Key Benefits:</p>
                  <div className="flex flex-wrap gap-1">
                    {plan.benefits.map((benefit, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`flex-1 bg-gradient-to-r ${plan.color} hover:opacity-90 text-white rounded-xl`}
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Start Workout
                  </Button>
                  <Button variant="outline" size="sm" className="px-3">
                    <div className="text-center">
                      <span className="block text-xs">Preview</span>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Achievement Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-600" />
              Weekly Challenge
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Complete 3 HIIT workouts</span>
                <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">
                  1/3 ✓
                </Badge>
              </div>
              <div className="w-full bg-yellow-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full w-1/3" />
              </div>
              <p className="text-xs text-gray-600">
                🎁 Reward: Unlock new yoga sequences!
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}