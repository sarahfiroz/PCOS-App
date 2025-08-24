import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flower, Calendar, ShoppingCart, Info, Star, Clock, Heart, Zap, Plus, Check, Package, Leaf, Moon, Sun, Target, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { unsplash_tool } from '../tools/unsplash';

interface SeedCycleProps {
  userData?: any;
}

export function SeedCycle({ userData }: SeedCycleProps) {
  const [currentCycleDay, setCurrentCycleDay] = useState(3);
  const [selectedSeeds, setSelectedSeeds] = useState<string[]>([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [dailyIntake, setDailyIntake] = useState<Record<string, boolean>>({});
  const [showEducationModal, setShowEducationModal] = useState(false);
  const [selectedSeedInfo, setSelectedSeedInfo] = useState<any>(null);

  // Seed cycling data
  const seedData = {
    'Flax Seeds': {
      phase: 'Follicular',
      days: '1-14',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a8f3c393?w=400&h=300&fit=crop',
      dosage: '1 tablespoon daily',
      timing: 'Morning with breakfast',
      pcosRating: 5,
      price: 8.99,
      benefits: [
        'Rich in omega-3 fatty acids that reduce inflammation',
        'Contains lignans that help balance estrogen levels',
        'High fiber content supports gut health and hormone metabolism',
        'May help reduce insulin resistance'
      ],
      pcosBenefits: 'Excellent for hormone balance and reducing inflammation associated with PCOS',
      nutritionFacts: {
        calories: '37 per tablespoon',
        omega3: '1.6g',
        fiber: '2.8g',
        lignans: 'Very High'
      }
    },
    'Pumpkin Seeds': {
      phase: 'Follicular',
      days: '1-14',
      image: 'https://images.unsplash.com/photo-1569976710208-b52636b52463?w=400&h=300&fit=crop',
      dosage: '1 tablespoon daily',
      timing: 'Afternoon snack or with lunch',
      pcosRating: 5,
      price: 12.99,
      benefits: [
        'High in zinc, essential for hormone production',
        'Rich in magnesium for muscle relaxation and mood',
        'Contains healthy fats that support hormone synthesis',
        'May help improve insulin sensitivity'
      ],
      pcosBenefits: 'Zinc deficiency is common in PCOS; these seeds help restore optimal levels',
      nutritionFacts: {
        calories: '94 per tablespoon',
        zinc: '0.6mg',
        magnesium: '37mg',
        protein: '3g'
      }
    },
    'Sesame Seeds': {
      phase: 'Luteal',
      days: '15-28',
      image: 'https://images.unsplash.com/photo-1612365608333-1d6b3c7a7b85?w=400&h=300&fit=crop',
      dosage: '1 tablespoon daily',
      timing: 'Evening with dinner',
      pcosRating: 4,
      price: 9.99,
      benefits: [
        'Contains sesamin and sesamolin that support liver detoxification',
        'Rich in calcium for bone health',
        'Provides vitamin E for antioxidant protection',
        'May help support progesterone production'
      ],
      pcosBenefits: 'Supports the luteal phase and helps with progesterone balance',
      nutritionFacts: {
        calories: '52 per tablespoon',
        calcium: '88mg',
        vitaminE: '0.2mg',
        lignans: 'High'
      }
    },
    'Sunflower Seeds': {
      phase: 'Luteal',
      days: '15-28',
      image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
      dosage: '1 tablespoon daily',
      timing: 'Morning or afternoon snack',
      pcosRating: 4,
      price: 7.99,
      benefits: [
        'High in vitamin E, a powerful antioxidant',
        'Contains selenium for thyroid support',
        'Rich in healthy fats for hormone production',
        'May help reduce cortisol levels'
      ],
      pcosBenefits: 'Vitamin E helps reduce oxidative stress common in PCOS',
      nutritionFacts: {
        calories: '51 per tablespoon',
        vitaminE: '2.3mg',
        selenium: '5.7mcg',
        protein: '2.1g'
      }
    }
  };

  // Calculate current phase
  const getCurrentPhase = () => {
    if (currentCycleDay <= 14) {
      return {
        name: 'Follicular Phase',
        description: 'Supporting estrogen production and egg development',
        color: 'from-pink-400 to-rose-500',
        icon: Sun,
        seeds: ['Flax Seeds', 'Pumpkin Seeds']
      };
    } else {
      return {
        name: 'Luteal Phase', 
        description: 'Supporting progesterone production and preparing for potential pregnancy',
        color: 'from-purple-400 to-indigo-500',
        icon: Moon,
        seeds: ['Sesame Seeds', 'Sunflower Seeds']
      };
    }
  };

  const currentPhase = getCurrentPhase();
  const phaseProgress = currentCycleDay <= 14 ? (currentCycleDay / 14) * 100 : ((currentCycleDay - 14) / 14) * 100;

  const toggleSeedSelection = (seedName: string) => {
    setSelectedSeeds(prev => 
      prev.includes(seedName)
        ? prev.filter(s => s !== seedName)
        : [...prev, seedName]
    );
  };

  const markSeedConsumed = (seedName: string) => {
    const today = new Date().toDateString();
    const key = `${today}-${seedName}`;
    setDailyIntake(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const isSeedConsumedToday = (seedName: string) => {
    const today = new Date().toDateString();
    const key = `${today}-${seedName}`;
    return dailyIntake[key] || false;
  };

  const showSeedInfo = (seedName: string) => {
    setSelectedSeedInfo(seedData[seedName as keyof typeof seedData]);
    setShowEducationModal(true);
  };

  const calculateTotalPrice = () => {
    return selectedSeeds.reduce((total, seedName) => {
      return total + (seedData[seedName as keyof typeof seedData]?.price || 0);
    }, 0);
  };

  const handleOrderSeeds = () => {
    const searchQuery = encodeURIComponent(`${selectedSeeds.join(' ')} organic raw seeds PCOS hormone balance`);
    window.open(`https://www.amazon.com/s?k=${searchQuery}&ref=nav_bb_sb`, '_blank');
    setShowOrderModal(false);
  };

  const SeedEducationModal = () => (
    <Dialog open={showEducationModal} onOpenChange={setShowEducationModal}>
      <DialogContent className="max-w-lg mx-auto bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 border-2 border-green-200 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Leaf className="w-6 h-6 text-green-600" />
            {selectedSeedInfo?.phase === 'Follicular' ? 'Follicular Phase' : 'Luteal Phase'} - {selectedSeedInfo && Object.keys(seedData).find(key => seedData[key as keyof typeof seedData] === selectedSeedInfo)}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            PCOS-specific benefits and nutritional information
          </DialogDescription>
        </DialogHeader>

        {selectedSeedInfo && (
          <div className="space-y-6 py-4">
            {/* Seed Image */}
            <div className="relative h-40 rounded-xl overflow-hidden">
              <ImageWithFallback
                src={selectedSeedInfo.image}
                alt={Object.keys(seedData).find(key => seedData[key as keyof typeof seedData] === selectedSeedInfo) || 'Seed'}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2">
                <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
                  ⭐ {selectedSeedInfo.pcosRating}/5 for PCOS
                </Badge>
              </div>
            </div>

            {/* Phase Info */}
            <div className={`bg-gradient-to-r ${currentPhase.color} p-4 rounded-xl text-white`}>
              <div className="flex items-center gap-2 mb-2">
                <currentPhase.icon className="w-5 h-5" />
                <h4 className="font-semibold">{selectedSeedInfo.phase} Phase</h4>
              </div>
              <p className="text-sm opacity-90">Days {selectedSeedInfo.days}</p>
              <p className="text-sm opacity-90">{currentPhase.description}</p>
            </div>

            {/* Dosage & Timing */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-3">Recommended Usage</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-blue-700">Dosage:</span>
                  <p className="text-blue-600">{selectedSeedInfo.dosage}</p>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Best Time:</span>
                  <p className="text-blue-600">{selectedSeedInfo.timing}</p>
                </div>
              </div>
            </div>

            {/* PCOS Benefits */}
            <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-3">💜 PCOS Benefits</h4>
              <p className="text-purple-700 text-sm mb-3 font-medium">{selectedSeedInfo.pcosBenefits}</p>
              <ul className="space-y-2">
                {selectedSeedInfo.benefits.map((benefit: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-purple-700 text-sm">
                    <span className="text-purple-500 mt-0.5">•</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Nutrition Facts */}
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-semibold text-green-800 mb-3">🥗 Nutrition Facts</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {Object.entries(selectedSeedInfo.nutritionFacts).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="font-medium text-green-700 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="text-green-600">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  const seedName = Object.keys(seedData).find(key => seedData[key as keyof typeof seedData] === selectedSeedInfo);
                  if (seedName) toggleSeedSelection(seedName);
                  setShowEducationModal(false);
                }}
                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={() => setShowEducationModal(false)}
                variant="outline"
                className="flex-1 border-green-300 text-green-700 hover:bg-green-50"
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );

  const OrderModal = () => (
    <Dialog open={showOrderModal} onOpenChange={setShowOrderModal}>
      <DialogContent className="max-w-lg mx-auto bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 border-2 border-orange-200">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Package className="w-6 h-6 text-orange-600" />
            Order Your Seed Cycling Kit
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            Get high-quality organic seeds for your PCOS hormone balance journey
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Selected Seeds */}
          <div className="bg-white/70 rounded-xl p-4 border border-orange-200">
            <h4 className="font-semibold text-gray-800 mb-3">Selected Seeds:</h4>
            <div className="space-y-2">
              {selectedSeeds.map(seedName => {
                const seed = seedData[seedName as keyof typeof seedData];
                return (
                  <div key={seedName} className="flex items-center justify-between p-2 bg-orange-50 rounded-lg">
                    <span className="font-medium">{seedName}</span>
                    <Badge className="bg-green-100 text-green-700">${seed.price}</Badge>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-orange-200 flex justify-between items-center">
              <span className="font-semibold text-gray-800">Total:</span>
              <span className="text-xl font-bold text-orange-600">${calculateTotalPrice().toFixed(2)}</span>
            </div>
          </div>

          {/* Benefits Summary */}
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-2">🌟 What You're Getting:</h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Organic, raw seeds for maximum potency</li>
              <li>• Complete 28-day cycle support</li>
              <li>• Hormone balance naturally</li>
              <li>• Prime delivery available</li>
            </ul>
          </div>

          {/* Order Button */}
          <Button
            onClick={handleOrderSeeds}
            className="w-full h-12 bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white font-semibold"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Order via Amazon - ${calculateTotalPrice().toFixed(2)}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Flower className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Seed Cycling</h1>
        </div>
        <p className="text-gray-600">Natural hormone balance through your cycle</p>
      </motion.div>

      <Tabs defaultValue="current" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="current" className="text-base">Current Phase</TabsTrigger>
          <TabsTrigger value="calendar" className="text-base">Full Cycle</TabsTrigger>
          <TabsTrigger value="shop" className="text-base">Shop Seeds</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-6">
          {/* Current Phase Card */}
          <Card className={`bg-gradient-to-r ${currentPhase.color} text-white overflow-hidden relative`}>
            <div className="absolute inset-0 bg-white/10" />
            <CardContent className="p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <currentPhase.icon className="w-8 h-8" />
                  <div>
                    <h3 className="text-xl font-bold">{currentPhase.name}</h3>
                    <p className="text-white/80 text-sm">{currentPhase.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">Day {currentCycleDay}</p>
                  <p className="text-white/80 text-sm">of 28</p>
                </div>
              </div>
              
              {/* Phase Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Phase Progress</span>
                  <span>{Math.round(phaseProgress)}%</span>
                </div>
                <Progress value={phaseProgress} className="bg-white/20" />
              </div>
            </CardContent>
          </Card>

          {/* Today's Seeds */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-600" />
                Today's Recommended Seeds
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentPhase.seeds.map(seedName => {
                const seed = seedData[seedName as keyof typeof seedData];
                const isConsumed = isSeedConsumedToday(seedName);
                
                return (
                  <motion.div
                    key={seedName}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                      isConsumed 
                        ? 'border-green-300 bg-green-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => markSeedConsumed(seedName)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={seed.image}
                          alt={seedName}
                          className="w-full h-full object-cover"
                        />
                        {isConsumed && (
                          <div className="absolute inset-0 bg-green-500/80 flex items-center justify-center">
                            <Check className="w-6 h-6 text-white" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{seedName}</h4>
                          <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-xs">
                            ⭐ {seed.pcosRating}/5
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{seed.dosage}</p>
                        <p className="text-xs text-gray-500">{seed.timing}</p>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            showSeedInfo(seedName);
                          }}
                        >
                          <Info className="w-3 h-3" />
                        </Button>
                        <motion.div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer ${
                            isConsumed 
                              ? 'bg-green-500 border-green-500 text-white' 
                              : 'border-gray-300 hover:border-green-500'
                          }`}
                          whileTap={{ scale: 0.95 }}
                        >
                          {isConsumed && <Check className="w-4 h-4" />}
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>

          {/* Benefits Summary */}
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-purple-600" />
                Why Seed Cycling for PCOS?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-purple-600 mt-0.5" />
                  <p>Naturally supports hormone balance through nutrition</p>
                </div>
                <div className="flex items-start gap-2">
                  <Leaf className="w-4 h-4 text-green-600 mt-0.5" />
                  <p>Provides essential nutrients often lacking in PCOS</p>
                </div>
                <div className="flex items-start gap-2">
                  <Heart className="w-4 h-4 text-pink-600 mt-0.5" />
                  <p>May help regulate irregular cycles naturally</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-6">
          {/* Cycle Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                28-Day Seed Cycling Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Follicular Phase */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-pink-500" />
                    <h4 className="font-semibold text-pink-700">Follicular Phase (Days 1-14)</h4>
                  </div>
                  <div className="bg-pink-50 rounded-xl p-4 border border-pink-200">
                    <p className="text-sm text-pink-700 mb-3">Supporting estrogen production and egg development</p>
                    <div className="grid grid-cols-2 gap-3">
                      {['Flax Seeds', 'Pumpkin Seeds'].map(seedName => (
                        <div key={seedName} className="flex items-center gap-2 p-2 bg-white rounded-lg">
                          <div className="w-8 h-8 rounded overflow-hidden">
                            <ImageWithFallback
                              src={seedData[seedName as keyof typeof seedData].image}
                              alt={seedName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="text-sm font-medium">{seedName}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Luteal Phase */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Moon className="w-5 h-5 text-purple-500" />
                    <h4 className="font-semibold text-purple-700">Luteal Phase (Days 15-28)</h4>
                  </div>
                  <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                    <p className="text-sm text-purple-700 mb-3">Supporting progesterone production and cycle completion</p>
                    <div className="grid grid-cols-2 gap-3">
                      {['Sesame Seeds', 'Sunflower Seeds'].map(seedName => (
                        <div key={seedName} className="flex items-center gap-2 p-2 bg-white rounded-lg">
                          <div className="w-8 h-8 rounded overflow-hidden">
                            <ImageWithFallback
                              src={seedData[seedName as keyof typeof seedData].image}
                              alt={seedName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="text-sm font-medium">{seedName}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>This Month's Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 text-center">
                {Array.from({ length: 28 }, (_, i) => {
                  const day = i + 1;
                  const isToday = day === currentCycleDay;
                  const isFollicular = day <= 14;
                  const isConsumed = Math.random() > 0.3; // Mock data
                  
                  return (
                    <div
                      key={day}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        isToday 
                          ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white ring-2 ring-pink-300' 
                          : isFollicular
                          ? isConsumed 
                            ? 'bg-pink-200 text-pink-800'
                            : 'bg-pink-100 text-pink-600'
                          : isConsumed
                          ? 'bg-purple-200 text-purple-800'
                          : 'bg-purple-100 text-purple-600'
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-4 text-xs text-gray-600">
                <span>Follicular Phase</span>
                <span>Luteal Phase</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shop" className="space-y-6">
          {/* Seeds Shopping */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Complete Seed Cycling Kit
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className="border-green-200 bg-green-50">
                <Leaf className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-700">
                  <strong>💡 Pro Tip:</strong> Buy organic, raw seeds in small quantities to ensure freshness. Store in the refrigerator for optimal nutrient retention.
                </AlertDescription>
              </Alert>

              {Object.entries(seedData).map(([seedName, seed]) => {
                const isSelected = selectedSeeds.includes(seedName);
                
                return (
                  <motion.div
                    key={seedName}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                      isSelected 
                        ? 'border-green-400 bg-green-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => toggleSeedSelection(seedName)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={seed.image}
                          alt={seedName}
                          className="w-full h-full object-cover"
                        />
                        {isSelected && (
                          <div className="absolute inset-0 bg-green-500/80 flex items-center justify-center">
                            <Check className="w-6 h-6 text-white" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{seedName}</h4>
                          <Badge className={`text-xs ${
                            seed.phase === 'Follicular' 
                              ? 'bg-pink-100 text-pink-700 border-pink-300'
                              : 'bg-purple-100 text-purple-700 border-purple-300'
                          }`}>
                            {seed.phase}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{seed.dosage}</p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-xs">
                            ⭐ {seed.pcosRating}/5
                          </Badge>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            ${seed.price}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            showSeedInfo(seedName);
                          }}
                        >
                          <Info className="w-3 h-3" />
                        </Button>
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleSeedSelection(seedName)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Order Button */}
              {selectedSeeds.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="sticky bottom-0 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-gray-200 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-gray-800">
                      {selectedSeeds.length} seed{selectedSeeds.length > 1 ? 's' : ''} selected
                    </span>
                    <span className="text-xl font-bold text-green-600">
                      ${calculateTotalPrice().toFixed(2)}
                    </span>
                  </div>
                  <Button
                    onClick={() => setShowOrderModal(true)}
                    className="w-full h-12 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Order Complete Kit - ${calculateTotalPrice().toFixed(2)}
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <SeedEducationModal />
      <OrderModal />
    </div>
  );
}