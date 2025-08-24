import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Calendar, Activity, TrendingUp, Baby, Utensils, Pill, Target, Zap, Star, ChevronRight, Plus, Bell, AlertCircle, Flower, Leaf, Sun, Moon, Droplets, CircleDot, Sparkles, Info, Clock, MapPin, Dumbbell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  onCycleClick: () => void;
  onPCOSClick: () => void;
  onSymptomsClick: () => void;
  onActivityClick: () => void;
  onSeedsClick?: () => void;
  userData: any;
}

export function Dashboard({ onCycleClick, onPCOSClick, onSymptomsClick, onActivityClick, onSeedsClick, userData }: DashboardProps) {
  const [currentCycleDay] = useState(userData?.currentCycleDay || 3);
  const [currentPhase] = useState(userData?.currentPhase || 'Menstruation');

  // Calculate cycle progress and phases
  const cycleProgress = (currentCycleDay / (userData?.averageCycleLength || 28)) * 100;

  // Get current cycle phase details with warm avatar info
  const getCurrentPhaseDetails = () => {
    if (currentCycleDay <= 5) {
      return {
        name: 'Menstruation',
        color: '#F1ADAD',
        bgColor: 'from-soft-pink-light to-warm-coral-light',
        icon: Droplets,
        description: 'Rest and self-care time',
        avatar: 'https://images.unsplash.com/photo-1594824506945-9d8f3f1e5a86?w=300&h=300&fit=crop&crop=face',
        whatToExpect: [
          'Menstrual flow for 3-7 days',
          'Possible cramping and bloating',
          'Lower energy levels',
          'Mood changes are normal'
        ],
        tips: [
          'Stay hydrated and rest',
          'Light exercise like yoga',
          'Use heating pad for cramps',
          'Track your symptoms'
        ],
        className: 'phase-menstrual'
      };
    } else if (currentCycleDay <= 14) {
      return {
        name: 'Follicular',
        color: '#A6B195',
        bgColor: 'from-sage-green-light to-teal-green-light',
        icon: Sun,
        description: 'Energy rising, time to plan',
        avatar: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=300&h=300&fit=crop&crop=face',
        whatToExpect: [
          'Increasing energy levels',
          'Improved mood and focus',
          'Skin starts clearing up',
          'Body preparing for ovulation'
        ],
        tips: [
          'Perfect time for new projects',
          'Increase workout intensity',
          'Plan important meetings',
          'Focus on goal setting'
        ],
        className: 'phase-follicular'
      };
    } else if (currentCycleDay <= 16) {
      return {
        name: 'Ovulation',
        color: '#E2AB50',
        bgColor: 'from-golden-yellow-light to-warm-coral-light',
        icon: Target,
        description: 'Peak fertility window',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
        whatToExpect: [
          'Peak energy and confidence',
          'Highest fertility period',
          'Glowing skin and hair',
          'Increased libido'
        ],
        tips: [
          'Great time for social activities',
          'Maximum workout performance',
          'Ideal for important presentations',
          'Track ovulation signs'
        ],
        className: 'phase-ovulation'
      };
    } else {
      return {
        name: 'Luteal',
        color: '#85A6A0',
        bgColor: 'from-teal-green-light to-sage-green-light',
        icon: Moon,
        description: 'Preparing for next cycle',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face',
        whatToExpect: [
          'Gradual energy decrease',
          'Possible PMS symptoms',
          'Increased appetite',
          'Need for more rest'
        ],
        tips: [
          'Focus on self-care',
          'Gentle exercise like walking',
          'Prepare for next cycle',
          'Practice stress management'
        ],
        className: 'phase-luteal'
      };
    }
  };

  const currentPhaseDetails = getCurrentPhaseDetails();

  // Calculate seed cycling phase
  const getSeedCyclingInfo = () => {
    if (currentCycleDay <= 14) {
      return {
        phase: 'Follicular',
        seeds: ['Flax Seeds', 'Pumpkin Seeds'],
        color: 'from-sage-green-light to-teal-green-light',
        description: 'Supporting estrogen production',
        icon: Sun
      };
    } else {
      return {
        phase: 'Luteal',
        seeds: ['Sesame Seeds', 'Sunflower Seeds'],
        color: 'from-teal-green-light to-deep-pink-light',
        description: 'Supporting progesterone production',
        icon: Moon
      };
    }
  };

  const seedInfo = getSeedCyclingInfo();

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const dayOfCycle = ((date.getDate() - today.getDate() + currentCycleDay + 28) % 28) || 28;
      let phaseColor = '#f8fafc';
      
      if (dayOfCycle <= 5) phaseColor = 'var(--soft-pink-extra-light)';
      else if (dayOfCycle <= 14) phaseColor = 'var(--sage-green-extra-light)';
      else if (dayOfCycle <= 16) phaseColor = 'var(--golden-yellow-extra-light)';
      else phaseColor = 'var(--teal-green-extra-light)';

      days.push({
        date,
        dayOfCycle,
        isCurrentMonth: date.getMonth() === currentMonth,
        isToday: date.toDateString() === today.toDateString(),
        phaseColor
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  const today = new Date();

  // Use real user data for health metrics
  const healthMetrics = [
    {
      title: 'Cycle Regularity',
      value: `${userData?.healthMetrics?.cycleRegularity || 78}%`,
      change: '+12%',
      icon: Calendar,
      color: 'text-soft-pink',
      bgColor: 'bg-soft-pink-extra-light',
      borderColor: 'border-soft-pink-light'
    },
    {
      title: 'Symptom Severity',
      value: userData?.healthMetrics?.symptomSeverity || 'Moderate',
      change: '-8%',
      icon: Heart,
      color: 'text-warm-coral',
      bgColor: 'bg-warm-coral-extra-light',
      borderColor: 'border-warm-coral-light'
    },
    {
      title: 'Activity Level',
      value: userData?.healthMetrics?.activityLevel || '6.2k steps',
      change: '+15%',
      icon: Activity,
      color: 'text-sage-green',
      bgColor: 'bg-sage-green-extra-light',
      borderColor: 'border-sage-green-light'
    },
    {
      title: 'Mood Score',
      value: `${userData?.healthMetrics?.moodScore || 7.2}/10`,
      change: '+0.5',
      icon: Star,
      color: 'text-golden-yellow',
      bgColor: 'bg-golden-yellow-extra-light',
      borderColor: 'border-golden-yellow-light'
    }
  ];

  const upcomingReminders = [
    {
      title: 'Take Evening Supplements',
      time: '8:00 PM Today',
      icon: Pill,
      color: 'text-teal-green',
      category: 'Medication'
    },
    {
      title: 'Seed Cycling - Flax Seeds',
      time: 'Tomorrow morning',
      icon: Leaf,
      color: 'text-sage-green',
      category: 'Nutrition'
    },
    {
      title: 'Dr. Smith Appointment',
      time: 'Friday 2:00 PM',
      icon: AlertCircle,
      color: 'text-warm-coral',
      category: 'Medical'
    },
    {
      title: 'Workout: Strength Training',
      time: 'Tomorrow 6:00 PM',
      icon: Dumbbell,
      color: 'text-golden-yellow',
      category: 'Fitness'
    }
  ];

  // Calculate days until next ovulation
  const daysUntilOvulation = Math.max(14 - currentCycleDay, 0);

  // Warm modern cycle wheel
  const WarmCycleWheel = () => {
    const radius = 85;
    const innerRadius = 70;
    const circumference = 2 * Math.PI * innerRadius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (cycleProgress / 100) * circumference;
    
    return (
      <div className="relative w-52 h-52 mx-auto">
        {/* Background with warm gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-soft-pink-extra-light to-warm-coral-extra-light rounded-full opacity-40"></div>
        
        {/* SVG Circle */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 200 200">
          {/* Outer dashed ring (warm light) */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke="var(--soft-pink-light)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="3 3"
            className="cycle-wheel-dashed"
          />
          
          {/* Inner progress ring (warm primary) */}
          <circle
            cx="100"
            cy="100"
            r={innerRadius}
            stroke="var(--soft-pink)"
            strokeWidth="4"
            fill="none"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className="cycle-wheel-solid transition-all duration-500"
          />
          
          {/* Center circle background */}
          <circle
            cx="100"
            cy="100"
            r="60"
            fill="white"
            stroke="var(--soft-pink-light)"
            strokeWidth="1"
          />
        </svg>
        
        {/* Center content - clickable */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer"
          onClick={onCycleClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="text-center space-y-1">
            <p className="text-xs text-deep-pink font-medium">
              {daysUntilOvulation > 0 ? 'Next ovulation in' : 'Ovulation window'}
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {daysUntilOvulation > 0 ? `${daysUntilOvulation} Days` : 'Now'}
            </p>
            <p className="text-xs font-semibold text-soft-pink cursor-pointer hover:text-deep-pink transition-colors">
              Track Cycle
            </p>
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Warm Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="modern-card bg-gradient-to-r from-soft-pink-extra-light to-warm-coral-extra-light border-soft-pink-light">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-warm">
                <ImageWithFallback
                  src={userData?.avatar}
                  alt="User avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Welcome back!</p>
                <p className="text-xs text-deep-pink">Ready to track your wellness journey today?</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-xs text-warm-coral">
                  <MapPin className="w-3 h-3" />
                  <span>{userData?.location?.split(',')[0] || 'New York'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Warm Cycle Wheel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Card className="modern-card p-6">
          <WarmCycleWheel />
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-4 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-soft-pink"></div>
                <span>Current: Day {currentCycleDay}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-sage-green"></div>
                <span>Avg: {userData?.averageCycleLength || 28} days</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Current Phase with Warm Avatar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className={`modern-card overflow-hidden ${currentPhaseDetails.className}`}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-6">
              {/* Warm Avatar */}
              <motion.div 
                className="avatar-3d avatar-float avatar-glow"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-16 h-16 rounded-full overflow-hidden shadow-warm border-2 border-white">
                  <ImageWithFallback
                    src={currentPhaseDetails.avatar}
                    alt={`${currentPhaseDetails.name} avatar`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
              
              {/* Phase Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <currentPhaseDetails.icon className="w-4 h-4 text-deep-pink" />
                  <h3 className="font-semibold text-gray-900">{currentPhaseDetails.name} Phase</h3>
                  <Badge className="badge-warm">
                    Day {currentCycleDay}
                  </Badge>
                </div>
                <p className="text-deep-pink text-sm mb-3">{currentPhaseDetails.description}</p>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-soft-pink" />
                  <span className="text-xs text-soft-pink font-medium">AI-powered insights available</span>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                  <Info className="w-4 h-4 text-soft-pink" />
                  What to Expect This Phase
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {currentPhaseDetails.whatToExpect?.slice(0, 4).map((item, index) => (
                    <div key={index} className="text-xs text-deep-pink bg-white/60 rounded-lg p-2 border border-soft-pink-light">
                      • {item}
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={onCycleClick}
                className="w-full btn-warm-primary rounded-xl h-10"
              >
                <Target className="w-4 h-4 mr-2" />
                View Full Cycle Details
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* PCOS & Family Planning - Warm Design */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card 
          className="modern-card cursor-pointer group hover:shadow-warm-md transition-all duration-200"
          onClick={onPCOSClick}
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-green-light to-sage-green-light rounded-xl flex items-center justify-center border border-teal-green-light group-hover:scale-105 transition-transform duration-200">
                  <Baby className="w-6 h-6 text-teal-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">PCOS & Family Planning</h3>
                  <p className="text-deep-pink text-sm">Personalized fertility insights</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="badge-warm-teal text-xs">
                      {userData?.goals?.length || 3} Active Goals
                    </Badge>
                    <span className="text-xs text-teal-green">Updated today</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-teal-green transition-colors" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Warm Health Overview */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-soft-pink" />
          Today's Health Snapshot
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {healthMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <Card className="modern-card hover:shadow-warm transition-shadow duration-200 cursor-pointer" onClick={() => {
                  if (metric.title === 'Activity Level') onActivityClick();
                  else if (metric.title === 'Symptom Severity') onSymptomsClick();
                }}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 ${metric.bgColor} rounded-xl flex items-center justify-center border ${metric.borderColor}`}>
                        <Icon className={`w-4 h-4 ${metric.color}`} />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-deep-pink mb-1">{metric.title}</p>
                      <p className="font-semibold text-gray-800 text-sm">{metric.value}</p>
                      <p className={`text-xs ${metric.change.startsWith('+') ? 'text-sage-green' : 'text-soft-pink'}`}>
                        {metric.change} this week
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Warm Seed Cycling Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card 
          className="modern-card cursor-pointer group hover:shadow-warm-md transition-all duration-200"
          onClick={onSeedsClick}
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-sage-green-light to-teal-green-light rounded-xl flex items-center justify-center border border-sage-green-light group-hover:scale-105 transition-transform duration-200">
                  <Flower className="w-5 h-5 text-sage-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Daily Seed Cycling</h3>
                  <p className="text-deep-pink text-sm">{seedInfo.description}</p>
                </div>
              </div>
              <Badge className="badge-warm-sage">
                Day {currentCycleDay}
              </Badge>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-medium text-deep-pink text-sm">Current Phase:</span>
                <div className="flex items-center gap-2">
                  <seedInfo.icon className="w-4 h-4 text-sage-green" />
                  <span className="font-semibold text-gray-800 text-sm">{seedInfo.phase}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <span className="font-medium text-deep-pink text-sm">Today's Seeds:</span>
                <div className="flex gap-2">
                  {seedInfo.seeds.map(seed => (
                    <Badge key={seed} className="badge-warm-sage text-xs">
                      {seed.split(' ')[0]}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-soft-pink-light">
                <Leaf className="w-3 h-3 text-sage-green" />
                <span className="text-xs text-deep-pink">Perfect timing for hormone support</span>
                <ChevronRight className="w-3 h-3 text-gray-400 group-hover:text-sage-green transition-colors ml-auto" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Warm Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="space-y-4"
      >
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          <Zap className="w-4 h-4 text-golden-yellow" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Card 
              className="modern-card cursor-pointer group"
              onClick={onSymptomsClick}
            >
              <CardContent className="p-4">
                <div className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 bg-warm-coral-extra-light rounded-xl flex items-center justify-center border border-warm-coral-light mb-3 group-hover:scale-105 transition-transform duration-200">
                    <Heart className="w-5 h-5 text-warm-coral" />
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-sm">Log Symptoms</h4>
                  <p className="text-xs text-deep-pink">Track PCOS symptoms daily</p>
                  <Badge className="badge-warm-coral text-xs mt-2">2 pending</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Card 
              className="modern-card cursor-pointer group"
              onClick={onActivityClick}
            >
              <CardContent className="p-4">
                <div className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 bg-sage-green-extra-light rounded-xl flex items-center justify-center border border-sage-green-light mb-3 group-hover:scale-105 transition-transform duration-200">
                    <Activity className="w-5 h-5 text-sage-green" />
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-sm">Track Activity</h4>
                  <p className="text-xs text-deep-pink">Record physical activities</p>
                  <Badge className="badge-warm-sage text-xs mt-2">
                    {userData?.healthMetrics?.activityLevel || '6.2k steps'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Warm Upcoming Reminders */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="space-y-4"
      >
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          <Bell className="w-4 h-4 text-golden-yellow" />
          Upcoming Reminders
        </h3>
        <Card className="modern-card">
          <CardContent className="p-4">
            <div className="space-y-3">
              {upcomingReminders.slice(0, 3).map((reminder, index) => {
                const Icon = reminder.icon;
                return (
                  <motion.div
                    key={reminder.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-soft-pink-extra-light transition-colors cursor-pointer"
                  >
                    <div className="w-6 h-6 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
                      <Icon className={`w-3 h-3 ${reminder.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{reminder.title}</p>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <p className="text-xs text-deep-pink">{reminder.time}</p>
                        <Badge className="badge-warm text-xs">{reminder.category}</Badge>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              <div className="pt-2 border-t border-soft-pink-light">
                <p className="text-xs text-center text-gray-500">
                  {upcomingReminders.length - 3} more reminders • 
                  <span className="text-soft-pink cursor-pointer hover:text-deep-pink ml-1">View all</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Prototype Demo Tip */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mb-8"
      >
        <Card className="modern-card bg-gradient-to-r from-golden-yellow-extra-light to-warm-coral-extra-light border-golden-yellow-light">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-golden-yellow-light rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-golden-yellow" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">✨ Interactive Prototype</p>
                <p className="text-xs text-deep-pink">Explore all features - tap navigation icons to discover more!</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}