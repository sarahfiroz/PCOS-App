import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Globe, Languages, ArrowRight, Eye, EyeOff, Mail, Lock, User, MapPin } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

interface AuthFlowProps {
  onComplete: (userData: any) => void;
}

export function AuthFlow({ onComplete }: AuthFlowProps) {
  const [currentStep, setCurrentStep] = useState('welcome'); // welcome, auth, region, language, setup
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    region: '',
    language: '',
    currency: 'USD'
  });

  const regions = [
    { id: 'us', name: 'United States', flag: '🇺🇸', currency: 'USD', languages: ['English'] },
    { id: 'uk', name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', languages: ['English'] },
    { id: 'de', name: 'Germany', flag: '🇩🇪', currency: 'EUR', languages: ['German', 'English'] },
    { id: 'pk', name: 'Pakistan', flag: '🇵🇰', currency: 'PKR', languages: ['Urdu', 'English', 'Punjabi'] },
    { id: 'in', name: 'India', flag: '🇮🇳', currency: 'INR', languages: ['Hindi', 'English', 'Tamil', 'Bengali'] },
    { id: 'ca', name: 'Canada', flag: '🇨🇦', currency: 'CAD', languages: ['English', 'French'] },
    { id: 'au', name: 'Australia', flag: '🇦🇺', currency: 'AUD', languages: ['English'] },
    { id: 'fr', name: 'France', flag: '🇫🇷', currency: 'EUR', languages: ['French', 'English'] },
  ];

  const selectedRegion = regions.find(r => r.id === formData.region);

  const handleNext = () => {
    switch (currentStep) {
      case 'welcome':
        setCurrentStep('auth');
        break;
      case 'auth':
        setCurrentStep('region');
        break;
      case 'region':
        setCurrentStep('language');
        break;
      case 'language':
        setCurrentStep('setup');
        break;
      case 'setup':
        onComplete({
          ...formData,
          currency: selectedRegion?.currency || 'USD'
        });
        break;
    }
  };

  const renderWelcome = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-8"
    >
      <div className="relative">
        <motion.div
          className="w-32 h-32 bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 rounded-full flex items-center justify-center mx-auto shadow-2xl"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart className="w-16 h-16 text-white" />
        </motion.div>
        <motion.div
          className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✨
        </motion.div>
      </div>

      <div className="space-y-4">
        <h1 className="text-4xl font-bold gradient-text">
          Welcome to HarmoNest
        </h1>
        <p className="text-lg text-gray-600 max-w-md mx-auto">
          Your personalized PCOS care companion designed to empower your wellness journey
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        <div className="text-center p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-200">
          <div className="text-2xl mb-2">🔄</div>
          <p className="text-sm text-gray-700">Cycle Tracking</p>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-200">
          <div className="text-2xl mb-2">🥗</div>
          <p className="text-sm text-gray-700">Meal Planning</p>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl border border-orange-200">
          <div className="text-2xl mb-2">🤖</div>
          <p className="text-sm text-gray-700">AI Assistant</p>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-200">
          <div className="text-2xl mb-2">👩‍⚕️</div>
          <p className="text-sm text-gray-700">Doctor Connect</p>
        </div>
      </div>

      <Button 
        onClick={handleNext}
        className="w-full max-w-sm mx-auto bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 h-14 rounded-2xl shadow-lg"
      >
        Get Started
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );

  const renderAuth = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-md mx-auto space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-gray-800">
          {authMode === 'signin' ? 'Welcome Back!' : 'Join HarmoNest'}
        </h2>
        <p className="text-gray-600">
          {authMode === 'signin' 
            ? 'Sign in to continue your wellness journey' 
            : 'Create your account to get started'
          }
        </p>
      </div>

      <Card className="border-2 border-pink-200 shadow-xl">
        <CardContent className="p-6 space-y-4">
          {authMode === 'signup' && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="pl-10 h-12 border-pink-200 focus:border-pink-400 bg-pink-50/50"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="pl-10 h-12 border-pink-200 focus:border-pink-400 bg-pink-50/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                className="pl-10 pr-10 h-12 border-pink-200 focus:border-pink-400 bg-pink-50/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <Button 
            onClick={handleNext}
            className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-xl"
          >
            {authMode === 'signin' ? 'Sign In' : 'Create Account'}
          </Button>

          <div className="text-center">
            <button
              onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
              className="text-pink-600 hover:text-pink-700 text-sm"
            >
              {authMode === 'signin' 
                ? "Don't have an account? Sign up" 
                : "Already have an account? Sign in"
              }
            </button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderRegionSelection = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-lg mx-auto space-y-6"
    >
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Globe className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">Select Your Region</h2>
        <p className="text-gray-600">
          Help us provide localized healthcare information and currency
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {regions.map((region) => (
          <motion.button
            key={region.id}
            onClick={() => setFormData(prev => ({ ...prev, region: region.id }))}
            className={`p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
              formData.region === region.id
                ? 'border-pink-500 bg-gradient-to-r from-pink-50 to-purple-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-pink-300 hover:shadow-md'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{region.flag}</span>
                <div>
                  <h3 className="font-semibold text-gray-800">{region.name}</h3>
                  <p className="text-sm text-gray-600">Currency: {region.currency}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {region.languages.slice(0, 2).map((lang) => (
                  <Badge key={lang} variant="outline" className="text-xs">
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <Button 
        onClick={handleNext}
        disabled={!formData.region}
        className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-xl disabled:opacity-50"
      >
        Continue
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );

  const renderLanguageSelection = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-md mx-auto space-y-6"
    >
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Languages className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">Choose Language</h2>
        <p className="text-gray-600">
          Select your preferred language for {selectedRegion?.name}
        </p>
      </div>

      <div className="space-y-3">
        {selectedRegion?.languages.map((language) => (
          <motion.button
            key={language}
            onClick={() => setFormData(prev => ({ ...prev, language }))}
            className={`w-full p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
              formData.language === language
                ? 'border-pink-500 bg-gradient-to-r from-pink-50 to-purple-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-pink-300 hover:shadow-md'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-800">{language}</span>
              {formData.language === language && (
                <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      <Button 
        onClick={handleNext}
        disabled={!formData.language}
        className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-xl disabled:opacity-50"
      >
        Complete Setup
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );

  const renderSetup = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-8"
    >
      <div className="relative">
        <motion.div
          className="w-24 h-24 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto shadow-xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            className="text-4xl text-white"
          >
            ✓
          </motion.div>
        </motion.div>
        <motion.div
          className="absolute -top-2 -right-2 text-2xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🎉
        </motion.div>
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">All Set!</h2>
        <p className="text-lg text-gray-600">
          Welcome to HarmoNest! Your personalized PCOS care journey starts now.
        </p>
      </div>

      <Card className="max-w-sm mx-auto bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200">
        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Name:</span>
              <span className="font-semibold text-gray-800">{formData.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Region:</span>
              <span className="font-semibold text-gray-800">
                {selectedRegion?.flag} {selectedRegion?.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Language:</span>
              <span className="font-semibold text-gray-800">{formData.language}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Currency:</span>
              <span className="font-semibold text-gray-800">{selectedRegion?.currency}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button 
        onClick={handleNext}
        className="w-full max-w-sm mx-auto bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 h-14 rounded-2xl shadow-lg"
      >
        Enter HarmoNest
        <Heart className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && (
            <motion.div key="welcome" exit={{ opacity: 0, x: -20 }}>
              {renderWelcome()}
            </motion.div>
          )}
          {currentStep === 'auth' && (
            <motion.div key="auth" exit={{ opacity: 0, x: -20 }}>
              {renderAuth()}
            </motion.div>
          )}
          {currentStep === 'region' && (
            <motion.div key="region" exit={{ opacity: 0, x: -20 }}>
              {renderRegionSelection()}
            </motion.div>
          )}
          {currentStep === 'language' && (
            <motion.div key="language" exit={{ opacity: 0, x: -20 }}>
              {renderLanguageSelection()}
            </motion.div>
          )}
          {currentStep === 'setup' && (
            <motion.div key="setup" exit={{ opacity: 0, x: -20 }}>
              {renderSetup()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Indicator */}
        <motion.div 
          className="flex justify-center mt-8 space-x-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {['welcome', 'auth', 'region', 'language', 'setup'].map((step, index) => (
            <div
              key={step}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                ['welcome', 'auth', 'region', 'language', 'setup'].indexOf(currentStep) >= index
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}