import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Plus, Calendar, Clock, Save, ArrowLeft, Footprints, Dumbbell, Bike, Waves, Utensils, Droplets, Moon, Heart, Zap, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ActivityTrackerProps {
  onBack: () => void;
}

export function ActivityTracker({ onBack }: ActivityTrackerProps) {
  const [selectedActivities, setSelectedActivities] = useState<any[]>([]);
  const [waterIntake, setWaterIntake] = useState([1.2]);
  const [sleepHours, setSleepHours] = useState([7.5]);
  const [moodRating, setMoodRating] = useState([4]);
  const [notes, setNotes] = useState('');
  const [isLogging, setIsLogging] = useState(false);

  const activityTypes = [
    {
      category: 'Cardio',
      color: 'from-red-500 to-orange-500',
      bgColor: 'from-red-50 to-orange-50',
      activities: [
        { id: 'walking', name: 'Walking', icon: Footprints, unit: 'steps', defaultValue: 5000 },
        { id: 'running', name: 'Running', icon: Zap, unit: 'minutes', defaultValue: 30 },
        { id: 'cycling', name: 'Cycling', icon: Bike, unit: 'minutes', defaultValue: 45 },
        { id: 'swimming', name: 'Swimming', icon: Waves, unit: 'minutes', defaultValue: 30 },
      ]
    },
    {
      category: 'Strength',
      color: 'from-purple-500 to-blue-500',
      bgColor: 'from-purple-50 to-blue-50',
      activities: [
        { id: 'weights', name: 'Weight Training', icon: Dumbbell, unit: 'minutes', defaultValue: 45 },
        { id: 'bodyweight', name: 'Bodyweight', icon: Target, unit: 'minutes', defaultValue: 30 },
        { id: 'resistance', name: 'Resistance Band', icon: Zap, unit: 'minutes', defaultValue: 20 },
      ]
    },
    {
      category: 'Wellness',
      color: 'from-green-500 to-teal-500',
      bgColor: 'from-green-50 to-teal-50',
      activities: [
        { id: 'yoga', name: 'Yoga', icon: Heart, unit: 'minutes', defaultValue: 30 },
        { id: 'meditation', name: 'Meditation', icon: Moon, unit: 'minutes', defaultValue: 15 },
        { id: 'stretching', name: 'Stretching', icon: Activity, unit: 'minutes', defaultValue: 15 },
      ]
    }
  ];

  const dailyGoals = {
    steps: 8000,
    water: 2.5, // liters
    sleep: 8, // hours
    exercise: 30 // minutes
  };

  const moodEmojis = ['😢', '😕', '😐', '🙂', '😊'];
  const moodLabels = ['Very Low', 'Low', 'Neutral', 'Good', 'Excellent'];

  const addActivity = (activity: any) => {
    const newActivity = {
      ...activity,
      value: activity.defaultValue,
      timestamp: new Date().toISOString()
    };
    setSelectedActivities(prev => [...prev, newActivity]);
  };

  const removeActivity = (index: number) => {
    setSelectedActivities(prev => prev.filter((_, i) => i !== index));
  };

  const updateActivityValue = (index: number, value: number) => {
    setSelectedActivities(prev => 
      prev.map((activity, i) => 
        i === index ? { ...activity, value } : activity
      )
    );
  };

  const calculateProgress = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getTotalExerciseMinutes = () => {
    return selectedActivities
      .filter(a => a.unit === 'minutes')
      .reduce((total, activity) => total + activity.value, 0);
  };

  const getTotalSteps = () => {
    const walkingActivity = selectedActivities.find(a => a.id === 'walking');
    return walkingActivity ? walkingActivity.value : 0;
  };

  const handleSaveLog = async () => {
    setIsLogging(true);
    
    // Simulate saving
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Here you would typically save to a database
    console.log('Saving activity log:', {
      activities: selectedActivities,
      waterIntake: waterIntake[0],
      sleepHours: sleepHours[0],
      moodRating: moodRating[0],
      notes,
      timestamp: new Date().toISOString()
    });
    
    setIsLogging(false);
    
    // Reset form
    setSelectedActivities([]);
    setWaterIntake([1.2]);
    setSleepHours([7.5]);
    setMoodRating([4]);
    setNotes('');
    
    // Show success and go back
    setTimeout(() => {
      onBack();
    }, 1000);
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
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Track Activity</h1>
              <p className="text-gray-600">Log your daily wellness activities</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Daily Goals Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              Today's Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {/* Steps */}
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Footprints className="w-6 h-6 text-white" />
                </div>
                <p className="text-lg font-bold text-gray-800">{getTotalSteps().toLocaleString()}</p>
                <p className="text-xs text-gray-600">of {dailyGoals.steps.toLocaleString()} steps</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${calculateProgress(getTotalSteps(), dailyGoals.steps)}%` }}
                  />
                </div>
              </div>

              {/* Water */}
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <p className="text-lg font-bold text-gray-800">{waterIntake[0]}L</p>
                <p className="text-xs text-gray-600">of {dailyGoals.water}L water</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${calculateProgress(waterIntake[0], dailyGoals.water)}%` }}
                  />
                </div>
              </div>

              {/* Exercise */}
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Dumbbell className="w-6 h-6 text-white" />
                </div>
                <p className="text-lg font-bold text-gray-800">{getTotalExerciseMinutes()}min</p>
                <p className="text-xs text-gray-600">of {dailyGoals.exercise}min exercise</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${calculateProgress(getTotalExerciseMinutes(), dailyGoals.exercise)}%` }}
                  />
                </div>
              </div>

              {/* Sleep */}
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Moon className="w-6 h-6 text-white" />
                </div>
                <p className="text-lg font-bold text-gray-800">{sleepHours[0]}h</p>
                <p className="text-xs text-gray-600">of {dailyGoals.sleep}h sleep</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-purple-400 to-indigo-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${calculateProgress(sleepHours[0], dailyGoals.sleep)}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Activity Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {activityTypes.map((category, categoryIndex) => (
          <Card key={category.category} className={`bg-gradient-to-r ${category.bgColor} border-transparent shadow-lg`}>
            <CardHeader>
              <CardTitle className={`text-lg bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.category} Activities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {category.activities.map((activity, index) => {
                  const Icon = activity.icon;
                  
                  return (
                    <motion.button
                      key={activity.id}
                      onClick={() => addActivity(activity)}
                      className="w-full p-3 rounded-xl border-2 border-gray-200 bg-white/50 hover:border-purple-300 hover:bg-white transition-all duration-200 text-left"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">
                          {activity.name}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Default: {activity.defaultValue} {activity.unit}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Selected Activities */}
      {selectedActivities.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-white/70 backdrop-blur-sm border-purple-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-600" />
                Today's Activities ({selectedActivities.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedActivities.map((activity, index) => {
                  const Icon = activity.icon;
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white rounded-xl p-4 border border-purple-200"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Icon className="w-5 h-5 text-purple-600" />
                          <span className="font-medium text-gray-800">{activity.name}</span>
                        </div>
                        <Button
                          onClick={() => removeActivity(index)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          Remove
                        </Button>
                      </div>
                      <div className="flex items-center gap-3">
                        <Input
                          type="number"
                          value={activity.value}
                          onChange={(e) => updateActivityValue(index, Number(e.target.value))}
                          className="flex-1 border-gray-200 focus:border-purple-400"
                        />
                        <span className="text-sm text-gray-600 min-w-[60px]">{activity.unit}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Water & Sleep Tracking */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Droplets className="w-5 h-5 text-cyan-600" />
              Daily Wellness Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Water Intake */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Water Intake</span>
                <Badge className="bg-cyan-100 text-cyan-700 border-cyan-300">
                  {waterIntake[0]}L / {dailyGoals.water}L
                </Badge>
              </div>
              <Slider
                value={waterIntake}
                onValueChange={setWaterIntake}
                max={4}
                min={0}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>0L</span>
                <span>4L</span>
              </div>
            </div>

            {/* Sleep Hours */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Sleep Duration</span>
                <Badge className="bg-purple-100 text-purple-700 border-purple-300">
                  {sleepHours[0]}h / {dailyGoals.sleep}h
                </Badge>
              </div>
              <Slider
                value={sleepHours}
                onValueChange={setSleepHours}
                max={12}
                min={4}
                step={0.5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>4h</span>
                <span>12h</span>
              </div>
            </div>

            {/* Mood Rating */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Overall Mood</span>
                <Badge className="bg-yellow-100 text-yellow-700 border-yellow-300">
                  {moodEmojis[moodRating[0] - 1]} {moodLabels[moodRating[0] - 1]}
                </Badge>
              </div>
              <Slider
                value={moodRating}
                onValueChange={setMoodRating}
                max={5}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs mt-1">
                {moodEmojis.map((emoji, index) => (
                  <span key={index} className={index + 1 === moodRating[0] ? 'scale-125' : 'opacity-50'}>
                    {emoji}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Additional Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="How did today's activities make you feel? Any PCOS symptoms you noticed after exercise?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[100px] border-gray-200 focus:border-purple-400"
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="sticky bottom-4 z-10"
      >
        <Button
          onClick={handleSaveLog}
          disabled={isLogging}
          className="w-full h-12 bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 font-semibold shadow-lg"
        >
          {isLogging ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
            />
          ) : (
            <Save className="w-5 h-5 mr-2" />
          )}
          {isLogging ? 'Saving Activity Log...' : 'Save Activity Log'}
        </Button>
      </motion.div>

      {/* Empty State */}
      {selectedActivities.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center py-8"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-orange-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Add Your Activities</h3>
          <p className="text-gray-500 text-sm">
            Select activities you've done today to track your wellness journey.
          </p>
        </motion.div>
      )}
    </div>
  );
}