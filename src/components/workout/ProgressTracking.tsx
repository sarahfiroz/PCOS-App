import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Calendar, Target, Award, ArrowLeft, Footprints, Scale, Flame, Clock, Heart, Dumbbell, Activity, ChevronRight, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface ProgressTrackingProps {
  onBack: () => void;
}

export function ProgressTracking({ onBack }: ProgressTrackingProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Mock workout history data
  const workoutHistory = [
    {
      id: 1,
      date: '2024-01-20',
      type: 'PCOS HIIT Training',
      duration: 25,
      calories: 180,
      rating: 4,
      notes: 'Felt energetic throughout!'
    },
    {
      id: 2,
      date: '2024-01-19',
      type: 'PCOS Strength Building',
      duration: 35,
      calories: 220,
      rating: 5,
      notes: 'Great strength session, increased weights'
    },
    {
      id: 3,
      date: '2024-01-18',
      type: 'PCOS Yoga & Flexibility',
      duration: 45,
      calories: 120,
      rating: 4,
      notes: 'Very relaxing, helped with stress'
    },
    {
      id: 4,
      date: '2024-01-17',
      type: 'Low-Impact Cardio',
      duration: 30,
      calories: 200,
      rating: 4,
      notes: 'Good cardio session'
    },
    {
      id: 5,
      date: '2024-01-16',
      type: 'PCOS HIIT Training',
      duration: 20,
      calories: 160,
      rating: 3,
      notes: 'Shorter session due to fatigue'
    }
  ];

  // Mock step history data
  const stepHistory = [
    { date: '2024-01-20', steps: 8543, goal: 8000, calories: 285 },
    { date: '2024-01-19', steps: 9234, goal: 8000, calories: 310 },
    { date: '2024-01-18', steps: 7456, goal: 8000, calories: 250 },
    { date: '2024-01-17', steps: 10234, goal: 8000, calories: 340 },
    { date: '2024-01-16', steps: 6789, goal: 8000, calories: 225 },
    { date: '2024-01-15', steps: 8901, goal: 8000, calories: 295 },
    { date: '2024-01-14', steps: 7234, goal: 8000, calories: 240 }
  ];

  // Mock weight tracking data
  const weightHistory = [
    { date: '2024-01-20', weight: 68.2, bodyFat: 28.5, muscle: 48.3 },
    { date: '2024-01-13', weight: 68.8, bodyFat: 29.1, muscle: 47.9 },
    { date: '2024-01-06', weight: 69.5, bodyFat: 29.8, muscle: 47.5 },
    { date: '2023-12-30', weight: 70.1, bodyFat: 30.2, muscle: 47.1 },
    { date: '2023-12-23', weight: 70.8, bodyFat: 30.8, muscle: 46.8 },
    { date: '2023-12-16', weight: 71.2, bodyFat: 31.2, muscle: 46.5 }
  ];

  const monthlyProgress = [
    { month: 'January', workouts: 15, goal: 16, minutes: 420, weight: -1.9 },
    { month: 'December', workouts: 12, goal: 16, minutes: 360, weight: -2.1 },
    { month: 'November', workouts: 15, goal: 16, minutes: 450, weight: -1.5 },
    { month: 'October', workouts: 14, goal: 16, minutes: 380, weight: -1.8 }
  ];

  const achievements = [
    { 
      title: '7-Day Streak', 
      description: 'Completed workouts for 7 consecutive days', 
      achieved: true,
      icon: '🔥',
      date: '2024-01-15'
    },
    { 
      title: 'Strength Builder', 
      description: 'Completed 10 strength training sessions', 
      achieved: true,
      icon: '💪',
      date: '2024-01-10'
    },
    { 
      title: 'Step Master', 
      description: 'Walked 10,000+ steps in a day', 
      achieved: true,
      icon: '👟',
      date: '2024-01-17'
    },
    { 
      title: 'Weight Loss Warrior', 
      description: 'Lost 2kg through consistent workouts', 
      achieved: true,
      icon: '⚖️',
      date: '2024-01-08'
    },
    { 
      title: '30-Day Challenge', 
      description: 'Workout 20+ days in a month', 
      achieved: false,
      icon: '🏆',
      progress: 65
    },
    { 
      title: 'HIIT Master', 
      description: 'Completed 20 HIIT sessions', 
      achieved: false,
      icon: '⚡',
      progress: 80
    }
  ];

  const pcosMetrics = [
    {
      label: 'Insulin Sensitivity',
      current: 85,
      previous: 70,
      improvement: '+15%',
      color: 'from-blue-500 to-cyan-500',
      icon: Target
    },
    {
      label: 'Energy Levels',
      current: 82,
      previous: 60,
      improvement: '+22%',
      color: 'from-green-500 to-emerald-500',
      icon: Flame
    },
    {
      label: 'Sleep Quality',
      current: 78,
      previous: 60,
      improvement: '+18%',
      color: 'from-purple-500 to-indigo-500',
      icon: Heart
    },
    {
      label: 'Stress Levels',
      current: 35,
      previous: 55,
      improvement: '-20%',
      color: 'from-orange-500 to-red-500',
      icon: Activity,
      inverse: true
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getTotalWeightLoss = () => {
    if (weightHistory.length < 2) return 0;
    return (weightHistory[weightHistory.length - 1].weight - weightHistory[0].weight).toFixed(1);
  };

  const getAverageSteps = () => {
    return Math.round(stepHistory.reduce((sum, day) => sum + day.steps, 0) / stepHistory.length);
  };

  const getTotalWorkoutMinutes = () => {
    return workoutHistory.reduce((sum, workout) => sum + workout.duration, 0);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <Button
          onClick={onBack}
          variant="outline"
          size="sm"
          className="rounded-full w-10 h-10 p-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Fitness Progress</h1>
              <p className="text-gray-600">Your wellness journey insights</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Overview Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg text-purple-800">This Month's Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{workoutHistory.length}</div>
                <div className="text-xs text-gray-600">Workouts Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">{getTotalWorkoutMinutes()}</div>
                <div className="text-xs text-gray-600">Total Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{getAverageSteps().toLocaleString()}</div>
                <div className="text-xs text-gray-600">Avg Daily Steps</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{getTotalWeightLoss()}</div>
                <div className="text-xs text-gray-600">Weight Change (kg)</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs for different tracking views */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs defaultValue="workouts" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 h-12">
            <TabsTrigger value="workouts" className="text-xs">Workouts</TabsTrigger>
            <TabsTrigger value="steps" className="text-xs">Steps</TabsTrigger>
            <TabsTrigger value="weight" className="text-xs">Weight</TabsTrigger>
            <TabsTrigger value="achievements" className="text-xs">Awards</TabsTrigger>
          </TabsList>

          {/* Workout History */}
          <TabsContent value="workouts" className="space-y-4">
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-orange-600" />
                  Workout History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {workoutHistory.map((workout, index) => (
                    <motion.div
                      key={workout.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-xl p-4 border border-orange-200 shadow-sm"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800">{workout.type}</h4>
                          <p className="text-sm text-gray-600">{formatDate(workout.date)}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3 h-3 ${
                                i < workout.rating 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300'
                              }`} 
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-2">
                        <div className="text-center">
                          <div className="text-sm font-semibold text-orange-600">{workout.duration}min</div>
                          <div className="text-xs text-gray-500">Duration</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-semibold text-red-600">{workout.calories}</div>
                          <div className="text-xs text-gray-500">Calories</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-semibold text-purple-600">{workout.rating}/5</div>
                          <div className="text-xs text-gray-500">Rating</div>
                        </div>
                      </div>
                      
                      {workout.notes && (
                        <div className="bg-gray-50 rounded-lg p-2 mt-2">
                          <p className="text-xs text-gray-600">💭 {workout.notes}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Steps History */}
          <TabsContent value="steps" className="space-y-4">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Footprints className="w-5 h-5 text-blue-600" />
                  Daily Steps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {stepHistory.map((day, index) => {
                    const percentage = (day.steps / day.goal) * 100;
                    const isGoalMet = day.steps >= day.goal;
                    
                    return (
                      <motion.div
                        key={day.date}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-xl p-4 border border-blue-200 shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-gray-800">{formatDate(day.date)}</h4>
                            <p className="text-sm text-gray-600">{day.steps.toLocaleString()} steps</p>
                          </div>
                          <div className="text-right">
                            <Badge className={`${
                              isGoalMet ? 'bg-green-100 text-green-700 border-green-300' : 'bg-yellow-100 text-yellow-700 border-yellow-300'
                            }`}>
                              {isGoalMet ? '✅ Goal Met!' : `${Math.round(percentage)}%`}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <motion.div
                              className={`h-2 rounded-full ${isGoalMet ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-blue-400 to-cyan-500'}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(percentage, 100)}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                            />
                          </div>
                          
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>🔥 {day.calories} calories burned</span>
                            <span>🎯 {day.goal.toLocaleString()} goal</span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Weight History */}
          <TabsContent value="weight" className="space-y-4">
            <Card className="bg-white/70 backdrop-blur-sm border-green-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Scale className="w-5 h-5 text-green-600" />
                  Weight & Body Composition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress Summary */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-green-600">{getTotalWeightLoss()}kg</div>
                        <div className="text-xs text-gray-600">Weight Change</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-blue-600">-2.7%</div>
                        <div className="text-xs text-gray-600">Body Fat</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-purple-600">+1.8%</div>
                        <div className="text-xs text-gray-600">Muscle Mass</div>
                      </div>
                    </div>
                  </div>

                  {/* Weight History */}
                  <div className="space-y-3">
                    {weightHistory.map((entry, index) => {
                      const isLatest = index === 0;
                      const prevEntry = weightHistory[index + 1];
                      const weightChange = prevEntry ? (entry.weight - prevEntry.weight).toFixed(1) : null;
                      
                      return (
                        <motion.div
                          key={entry.date}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`bg-white rounded-xl p-4 border shadow-sm ${
                            isLatest ? 'border-green-300 bg-green-50' : 'border-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-medium text-gray-800">{formatDate(entry.date)}</h4>
                              <div className="flex items-center gap-2">
                                <span className="text-lg font-bold text-green-600">{entry.weight}kg</span>
                                {weightChange && (
                                  <Badge className={`text-xs ${
                                    parseFloat(weightChange) <= 0 
                                      ? 'bg-green-100 text-green-700 border-green-300' 
                                      : 'bg-red-100 text-red-700 border-red-300'
                                  }`}>
                                    {parseFloat(weightChange) <= 0 ? '↓' : '↑'} {Math.abs(parseFloat(weightChange))}kg
                                  </Badge>
                                )}
                              </div>
                            </div>
                            {isLatest && (
                              <Badge className="bg-green-100 text-green-700 border-green-300">
                                Latest
                              </Badge>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-blue-50 rounded-lg p-2">
                              <div className="text-blue-600 font-medium">{entry.bodyFat}%</div>
                              <div className="text-xs text-gray-600">Body Fat</div>
                            </div>
                            <div className="bg-purple-50 rounded-lg p-2">
                              <div className="text-purple-600 font-medium">{entry.muscle}%</div>
                              <div className="text-xs text-gray-600">Muscle Mass</div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements */}
          <TabsContent value="achievements" className="space-y-4">
            <Card className="bg-white/70 backdrop-blur-sm border-yellow-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Your Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 border rounded-xl transition-all duration-200 ${
                        achievement.achieved 
                          ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' 
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                          achievement.achieved 
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-md' 
                            : 'bg-gray-300 text-gray-600'
                        }`}>
                          {achievement.achieved ? '✨' : achievement.icon}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h5 className={`font-medium text-sm ${
                              achievement.achieved ? 'text-orange-800' : 'text-gray-700'
                            }`}>
                              {achievement.title}
                            </h5>
                            {achievement.achieved && achievement.date && (
                              <Badge variant="outline" className="text-xs border-orange-300 text-orange-700">
                                {formatDate(achievement.date)}
                              </Badge>
                            )}
                          </div>
                          
                          <p className={`text-xs mb-2 ${
                            achievement.achieved ? 'text-orange-700' : 'text-gray-600'
                          }`}>
                            {achievement.description}
                          </p>
                          
                          {!achievement.achieved && achievement.progress && (
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs text-gray-600">
                                <span>Progress</span>
                                <span>{achievement.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <motion.div
                                  className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${achievement.progress}%` }}
                                  transition={{ duration: 1, delay: index * 0.1 }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* PCOS Health Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-600" />
              PCOS Health Improvements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {pcosMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="text-center p-4 bg-white rounded-xl border border-pink-200 shadow-sm"
                  >
                    <div className={`w-10 h-10 bg-gradient-to-r ${metric.color} rounded-full flex items-center justify-center mx-auto mb-2 shadow-md`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{metric.label}</p>
                    <p className={`text-lg font-bold ${
                      metric.inverse ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {metric.improvement}
                    </p>
                    <p className="text-xs text-gray-500">vs last month</p>
                    
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1">
                        <motion.div
                          className={`h-1 rounded-full bg-gradient-to-r ${metric.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.current}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}