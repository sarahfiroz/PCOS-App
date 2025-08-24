import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Footprints, Target, TrendingUp, Award, Flame, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface StepCounterProps {
  onBack: () => void;
}

export function StepCounter({ onBack }: StepCounterProps) {
  const [currentSteps, setCurrentSteps] = useState(8543);
  const [dailyGoal] = useState(10000);
  const [isTracking, setIsTracking] = useState(true);
  const [weeklyData] = useState([
    { day: 'Mon', steps: 8234, goal: 10000 },
    { day: 'Tue', steps: 9876, goal: 10000 },
    { day: 'Wed', steps: 7432, goal: 10000 },
    { day: 'Thu', steps: 11203, goal: 10000 },
    { day: 'Fri', steps: 8765, goal: 10000 },
    { day: 'Sat', steps: 9543, goal: 10000 },
    { day: 'Today', steps: currentSteps, goal: 10000 },
  ]);

  const progressPercentage = Math.min((currentSteps / dailyGoal) * 100, 100);
  const circumference = 2 * Math.PI * 85; // radius = 85
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

  const distanceKm = (currentSteps * 0.0008).toFixed(1); // Approximate conversion
  const caloriesBurned = Math.round(currentSteps * 0.04); // Approximate conversion
  const activeMinutes = Math.round(currentSteps / 120); // Approximate conversion

  // Simulate real-time step counting
  useEffect(() => {
    if (!isTracking) return;

    const interval = setInterval(() => {
      // Randomly add 0-3 steps every few seconds to simulate movement
      const random = Math.random();
      if (random > 0.7) {
        setCurrentSteps(prev => prev + Math.floor(Math.random() * 4));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isTracking]);

  const achievements = [
    { 
      icon: Award, 
      title: 'First 5K!', 
      description: 'Completed 5000 steps', 
      achieved: currentSteps >= 5000,
      color: 'from-yellow-400 to-orange-500'
    },
    { 
      icon: Target, 
      title: 'Daily Goal', 
      description: 'Reached 10000 steps', 
      achieved: currentSteps >= dailyGoal,
      color: 'from-green-400 to-emerald-500'
    },
    { 
      icon: Flame, 
      title: 'Calorie Crusher', 
      description: 'Burned 300+ calories', 
      achieved: caloriesBurned >= 300,
      color: 'from-red-400 to-pink-500'
    },
  ];

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="p-2 hover:bg-pink-100"
        >
          ← Back
        </Button>
        <h1 className="text-2xl font-bold text-gray-800">Step Counter</h1>
        <Button
          onClick={() => setIsTracking(!isTracking)}
          variant={isTracking ? "default" : "outline"}
          size="sm"
          className={isTracking ? "bg-green-500 hover:bg-green-600" : ""}
        >
          {isTracking ? 'Tracking' : 'Paused'}
        </Button>
      </motion.div>

      {/* Main Step Counter Wheel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
        className="flex justify-center"
      >
        <div className="relative w-72 h-72">
          {/* Background Circle */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#fce7f3"
              strokeWidth="12"
              className="opacity-50"
            />
            {/* Progress Circle */}
            <motion.circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="url(#stepGradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
            
            {/* Goal markers */}
            {[25, 50, 75, 100].map((percent, index) => {
              const angle = (percent / 100) * 360 - 90;
              const x = 100 + 85 * Math.cos(angle * (Math.PI / 180));
              const y = 100 + 85 * Math.sin(angle * (Math.PI / 180));
              return (
                <circle
                  key={percent}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="white"
                  stroke="#ec4899"
                  strokeWidth="2"
                />
              );
            })}
            
            <defs>
              <linearGradient id="stepGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              <Footprints className="w-8 h-8 text-pink-500 mx-auto" />
              <motion.p 
                className="text-4xl font-bold text-gray-800"
                key={currentSteps}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {currentSteps.toLocaleString()}
              </motion.p>
              <p className="text-sm text-gray-600">steps today</p>
              <p className="text-xs text-gray-500">
                {Math.round(progressPercentage)}% of {dailyGoal.toLocaleString()} goal
              </p>
            </motion.div>
          </div>

          {/* Floating Achievement Badge */}
          {currentSteps >= dailyGoal && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <Award className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-3 gap-4"
      >
        {[
          { label: 'Distance', value: `${distanceKm} km`, icon: Target, color: 'from-blue-400 to-cyan-500' },
          { label: 'Calories', value: `${caloriesBurned}`, icon: Flame, color: 'from-red-400 to-pink-500' },
          { label: 'Active Min', value: `${activeMinutes} min`, icon: Clock, color: 'from-green-400 to-emerald-500' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-2 shadow-md`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg font-bold text-gray-800">{stat.value}</p>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Weekly Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg text-gray-800">Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="grid grid-cols-7 gap-2">
              {weeklyData.map((day, index) => {
                const dayProgress = (day.steps / day.goal) * 100;
                const isToday = day.day === 'Today';
                return (
                  <div key={day.day} className="text-center">
                    <div className="text-xs text-gray-500 mb-2">{day.day}</div>
                    <div className="relative h-20 w-full">
                      <div className="absolute bottom-0 w-full bg-gray-200 rounded-t-lg overflow-hidden">
                        <motion.div
                          className={`bg-gradient-to-t ${
                            dayProgress >= 100 
                              ? 'from-green-400 to-emerald-500'
                              : isToday
                              ? 'from-pink-400 to-purple-500'
                              : 'from-blue-400 to-cyan-500'
                          } transition-all duration-500`}
                          style={{ height: `${Math.min(dayProgress, 100)}%` }}
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.min(dayProgress, 100)}%` }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                        />
                      </div>
                      {dayProgress >= 100 && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          className="absolute -top-2 left-1/2 transform -translate-x-1/2"
                        >
                          <Award className="w-4 h-4 text-yellow-500" />
                        </motion.div>
                      )}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {(day.steps / 1000).toFixed(1)}k
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg text-gray-800">Today's Achievements</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-3">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: achievement.achieved ? 1 : 0.5,
                    x: 0,
                    scale: achievement.achieved ? 1 : 0.95
                  }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    achievement.achieved 
                      ? 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200' 
                      : 'bg-gray-50 border border-gray-200'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    achievement.achieved 
                      ? `bg-gradient-to-r ${achievement.color}` 
                      : 'bg-gray-300'
                  }`}>
                    <Icon className={`w-5 h-5 ${achievement.achieved ? 'text-white' : 'text-gray-500'}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${achievement.achieved ? 'text-green-800' : 'text-gray-600'}`}>
                      {achievement.title}
                    </h4>
                    <p className={`text-sm ${achievement.achieved ? 'text-green-600' : 'text-gray-500'}`}>
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.achieved && (
                    <Badge className="bg-green-100 text-green-800 border-green-300">
                      ✓ Done
                    </Badge>
                  )}
                </motion.div>
              );
            })}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}