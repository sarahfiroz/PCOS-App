import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Utensils, Home, User, Stethoscope, Dumbbell, Flower } from 'lucide-react';
import { AuthFlow } from './components/auth/AuthFlow';
import { Dashboard } from './components/Dashboard';
import { Profile } from './components/Profile';
import { CycleTracking } from './components/CycleTracking';
import { PCOSFamilyPlanning } from './components/PCOSFamilyPlanning';
import { MealPlanner } from './components/MealPlanner';
import { SeedCycle } from './components/SeedCycle';
import { DoctorPanel } from './components/DoctorPanel';
import { WorkoutPlans } from './components/WorkoutPlans';
import { FloatingAIChatbot } from './components/FloatingAIChatbot';
import { SymptomLogger } from './components/SymptomLogger';
import { ActivityTracker } from './components/ActivityTracker';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Enhanced bottom navigation with Seed Cycling
  const mainTabs = [
    { id: 'dashboard', label: 'Home', icon: Home, color: 'from-soft-pink to-warm-coral' },
    { id: 'meals', label: 'Food', icon: Utensils, color: 'from-warm-coral to-golden-yellow' },
    { id: 'seeds', label: 'Seeds', icon: Flower, color: 'from-sage-green to-teal-green' },
    { id: 'doctor', label: 'Doctor', icon: Stethoscope, color: 'from-teal-green to-sage-green' },
    { id: 'workout', label: 'Workout', icon: Dumbbell, color: 'from-golden-yellow to-warm-coral' },
    { id: 'profile', label: 'Profile', icon: User, color: 'from-soft-pink to-deep-pink' },
  ];

  const handleAuthComplete = (user: any) => {
    setUserData(user);
    setIsAuthenticated(true);
  };

  const handleCycleClick = () => {
    setActiveTab('cycle');
  };

  const handlePCOSClick = () => {
    setActiveTab('pcos');
  };

  const handleSymptomsClick = () => {
    setActiveTab('symptoms');
  };

  const handleActivityClick = () => {
    setActiveTab('activity');
  };

  const handleSeedsClick = () => {
    setActiveTab('seeds');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            onCycleClick={handleCycleClick}
            onPCOSClick={handlePCOSClick}
            onSymptomsClick={handleSymptomsClick}
            onActivityClick={handleActivityClick}
            onSeedsClick={handleSeedsClick}
            userData={userData}
          />
        );
      case 'profile':
        return <Profile userData={userData} />;
      case 'cycle':
        return <CycleTracking />;
      case 'pcos':
        return <PCOSFamilyPlanning />;
      case 'meals':
        return <MealPlanner />;
      case 'seeds':
        return <SeedCycle userData={userData} />;
      case 'doctor':
        return <DoctorPanel userData={userData} />;
      case 'workout':
        return <WorkoutPlans />;
      case 'symptoms':
        return <SymptomLogger onBack={() => setActiveTab('dashboard')} />;
      case 'activity':
        return <ActivityTracker onBack={() => setActiveTab('dashboard')} />;
      default:
        return (
          <Dashboard 
            onCycleClick={handleCycleClick}
            onPCOSClick={handlePCOSClick}
            onSymptomsClick={handleSymptomsClick}
            onActivityClick={handleActivityClick}
            onSeedsClick={handleSeedsClick}
            userData={userData}
          />
        );
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Show authentication flow if not authenticated
  if (!isAuthenticated) {
    return <AuthFlow onComplete={handleAuthComplete} />;
  }

  return (
    <div className="min-h-screen relative" style={{
      background: 'linear-gradient(135deg, #F6F1F8 0%, #F9F5F0 50%, #F0F8F5 100%)'
    }}>
      {/* Header - only show on main tabs */}
      {mainTabs.find(tab => tab.id === activeTab) && (
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-40 shadow-warm-lg"
          style={{
            background: 'linear-gradient(135deg, #F1ADAD 0%, #F6B19A 50%, #E2AB50 100%)'
          }}
        >
          <div className="px-4 py-6">
            <div className="flex items-center justify-between">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-md">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">
                    {getGreeting()}, {userData?.name?.split(' ')[0] || 'Beautiful'}!
                  </h1>
                  <p className="text-white/80 text-sm">Your PCOS care companion</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="text-right text-white"
              >
                <p className="text-sm opacity-80">Next Period</p>
                <p className="font-semibold">~12 days</p>
              </motion.div>
            </div>
          </div>

          {/* Current Cycle Status - only on dashboard */}
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white/10 backdrop-blur-md mx-4 mb-4 rounded-2xl p-4"
            >
              <div className="flex items-center justify-between text-white">
                <div>
                  <p className="text-sm opacity-80">Current Cycle Day</p>
                  <p className="text-3xl font-bold">Day 3</p>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-80">Phase</p>
                  <p className="text-lg font-semibold">Menstruation</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Seed Cycling Status - only on seeds tab */}
          {activeTab === 'seeds' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white/10 backdrop-blur-md mx-4 mb-4 rounded-2xl p-4"
            >
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <Flower className="w-8 h-8" />
                  <div>
                    <p className="text-sm opacity-80">Current Phase</p>
                    <p className="text-lg font-semibold">Follicular - Day 3</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-80">Today's Seeds</p>
                  <p className="text-sm font-semibold">Flax & Pumpkin</p>
                </div>
              </div>
            </motion.div>
          )}
        </motion.header>
      )}

      {/* Main Content */}
      <main className={`pb-24 min-h-[calc(100vh-200px)] ${
        !mainTabs.find(tab => tab.id === activeTab) ? 'pt-6' : ''
      }`}>
        <div className="px-4 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Back button for non-main tabs */}
      <AnimatePresence>
        {!mainTabs.find(tab => tab.id === activeTab) && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed top-6 left-4 z-30"
          >
            <motion.button
              onClick={() => setActiveTab('dashboard')}
              className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full shadow-warm flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Home className="w-6 h-6 text-soft-pink" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Bottom Navigation with Seed Cycling */}
      {mainTabs.find(tab => tab.id === activeTab) && (
        <motion.nav
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg shadow-warm-lg"
          style={{
            borderTop: '1px solid rgba(241, 173, 173, 0.2)'
          }}
        >
          <div className="px-2 py-3">
            <div className="flex items-center justify-around">
              {mainTabs.map((tab, index) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="relative flex flex-col items-center gap-1 py-2 px-2 rounded-2xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    {/* Active Background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabBg"
                        className="absolute inset-0 bg-gradient-to-r from-soft-pink-extra-light to-warm-coral-extra-light rounded-2xl border border-soft-pink-light"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    
                    {/* Icon Container */}
                    <div className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive 
                        ? `bg-gradient-to-r ${tab.color} shadow-lg shadow-pink-500/25` 
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}>
                      <Icon className={`w-4 h-4 transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-gray-600'
                      }`} />
                      
                      {/* Active Indicator */}
                      {isActive && (
                        <motion.div
                          className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 500, damping: 20 }}
                        />
                      )}
                    </div>
                    
                    {/* Label */}
                    <span className={`text-xs transition-colors duration-300 relative z-10 text-center font-medium ${ 
                      isActive ? 'text-deep-pink' : 'text-gray-600'
                    }`}>
                      {tab.label}
                    </span>

                    {/* Notification Badge for doctor tab */}
                    {tab.id === 'doctor' && !isActive && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}

                    {/* Seed Cycling Progress Indicator */}
                    {tab.id === 'seeds' && !isActive && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-green-500 to-purple-500 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.nav>
      )}

      {/* Floating AI Chatbot - only show on main tabs */}
      {mainTabs.find(tab => tab.id === activeTab) && <FloatingAIChatbot />}
    </div>
  );
}