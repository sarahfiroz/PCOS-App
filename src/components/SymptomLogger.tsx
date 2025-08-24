import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Plus, Calendar, Clock, AlertCircle, ThermometerSun, Zap, Heart, Moon, Utensils, Droplets, Activity, Save, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface SymptomLoggerProps {
  onBack: () => void;
}

export function SymptomLogger({ onBack }: SymptomLoggerProps) {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState('');
  const [selectedTime, setSelectedTime] = useState('now');
  const [isLogging, setIsLogging] = useState(false);

  const symptomCategories = [
    {
      category: 'Physical',
      color: 'from-red-500 to-pink-500',
      bgColor: 'from-red-50 to-pink-50',
      symptoms: [
        { id: 'cramps', name: 'Cramps', icon: '🤕', description: 'Menstrual or abdominal pain' },
        { id: 'bloating', name: 'Bloating', icon: '🎈', description: 'Abdominal swelling or fullness' },
        { id: 'headache', name: 'Headache', icon: '🤯', description: 'Head pain or pressure' },
        { id: 'breast-tenderness', name: 'Breast Tenderness', icon: '💔', description: 'Chest sensitivity or pain' },
        { id: 'back-pain', name: 'Back Pain', icon: '🦴', description: 'Lower back discomfort' },
        { id: 'acne', name: 'Acne/Skin Issues', icon: '🔴', description: 'Skin breakouts or changes' }
      ]
    },
    {
      category: 'Emotional',
      color: 'from-purple-500 to-blue-500',
      bgColor: 'from-purple-50 to-blue-50',
      symptoms: [
        { id: 'mood-swings', name: 'Mood Swings', icon: '🎭', description: 'Rapid emotional changes' },
        { id: 'anxiety', name: 'Anxiety', icon: '😰', description: 'Feeling worried or nervous' },
        { id: 'depression', name: 'Low Mood', icon: '😢', description: 'Feeling sad or down' },
        { id: 'irritability', name: 'Irritability', icon: '😤', description: 'Feeling easily annoyed' },
        { id: 'stress', name: 'Stress', icon: '😓', description: 'Feeling overwhelmed' }
      ]
    },
    {
      category: 'Energy & Sleep',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50',
      symptoms: [
        { id: 'fatigue', name: 'Fatigue', icon: '😴', description: 'Feeling very tired' },
        { id: 'insomnia', name: 'Sleep Issues', icon: '🌙', description: 'Trouble sleeping' },
        { id: 'low-energy', name: 'Low Energy', icon: '🔋', description: 'Feeling drained' },
        { id: 'brain-fog', name: 'Brain Fog', icon: '🌫️', description: 'Difficulty concentrating' }
      ]
    },
    {
      category: 'PCOS Specific',
      color: 'from-green-500 to-teal-500',
      bgColor: 'from-green-50 to-teal-50',
      symptoms: [
        { id: 'hirsutism', name: 'Excessive Hair Growth', icon: '🧔‍♀️', description: 'Unwanted facial/body hair' },
        { id: 'hair-loss', name: 'Hair Thinning', icon: '💇‍♀️', description: 'Hair loss or thinning' },
        { id: 'weight-gain', name: 'Weight Changes', icon: '⚖️', description: 'Unexpected weight changes' },
        { id: 'irregular-periods', name: 'Irregular Periods', icon: '📅', description: 'Unpredictable cycles' },
        { id: 'hot-flashes', name: 'Hot Flashes', icon: '🔥', description: 'Sudden heat sensations' }
      ]
    }
  ];

  const timeOptions = [
    { id: 'now', label: 'Right Now', icon: Clock },
    { id: 'morning', label: 'This Morning', icon: ThermometerSun },
    { id: 'afternoon', label: 'This Afternoon', icon: Zap },
    { id: 'evening', label: 'This Evening', icon: Moon }
  ];

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms(prev => {
      if (prev.includes(symptomId)) {
        const newSymptoms = prev.filter(id => id !== symptomId);
        const newSeverity = { ...severity };
        delete newSeverity[symptomId];
        setSeverity(newSeverity);
        return newSymptoms;
      } else {
        setSeverity(prev => ({ ...prev, [symptomId]: 3 }));
        return [...prev, symptomId];
      }
    });
  };

  const updateSeverity = (symptomId: string, value: number[]) => {
    setSeverity(prev => ({ ...prev, [symptomId]: value[0] }));
  };

  const getSeverityLabel = (level: number) => {
    if (level <= 2) return { label: 'Mild', color: 'text-green-600' };
    if (level <= 4) return { label: 'Moderate', color: 'text-yellow-600' };
    return { label: 'Severe', color: 'text-red-600' };
  };

  const handleSaveLog = async () => {
    setIsLogging(true);
    
    // Simulate saving
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Here you would typically save to a database
    console.log('Saving symptom log:', {
      symptoms: selectedSymptoms,
      severity,
      notes,
      time: selectedTime,
      timestamp: new Date().toISOString()
    });
    
    setIsLogging(false);
    
    // Reset form
    setSelectedSymptoms([]);
    setSeverity({});
    setNotes('');
    setSelectedTime('now');
    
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
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Log Symptoms</h1>
              <p className="text-gray-600">Track how you're feeling today</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Time Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-white/70 backdrop-blur-sm border-purple-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              When did you experience these symptoms?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {timeOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.id}
                    onClick={() => setSelectedTime(option.id)}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                      selectedTime === option.id
                        ? 'border-purple-400 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className={`w-5 h-5 mx-auto mb-1 ${
                      selectedTime === option.id ? 'text-purple-600' : 'text-gray-500'
                    }`} />
                    <span className={`text-sm font-medium ${
                      selectedTime === option.id ? 'text-purple-700' : 'text-gray-700'
                    }`}>
                      {option.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Symptom Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {symptomCategories.map((category, categoryIndex) => (
          <Card key={category.category} className={`bg-gradient-to-r ${category.bgColor} border-transparent shadow-lg`}>
            <CardHeader>
              <CardTitle className={`text-lg bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.category} Symptoms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {category.symptoms.map((symptom, index) => {
                  const isSelected = selectedSymptoms.includes(symptom.id);
                  
                  return (
                    <motion.div
                      key={symptom.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
                    >
                      <motion.button
                        onClick={() => toggleSymptom(symptom.id)}
                        className={`w-full p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                          isSelected
                            ? 'border-purple-400 bg-white shadow-md'
                            : 'border-gray-200 hover:border-purple-300 bg-white/50'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{symptom.icon}</span>
                          <span className={`text-sm font-medium ${
                            isSelected ? 'text-purple-700' : 'text-gray-700'
                          }`}>
                            {symptom.name}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">{symptom.description}</p>
                        
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-3 pt-3 border-t border-purple-200"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-medium text-gray-600">Severity:</span>
                              <Badge className={`${getSeverityLabel(severity[symptom.id] || 3).color} bg-transparent border`}>
                                {getSeverityLabel(severity[symptom.id] || 3).label}
                              </Badge>
                            </div>
                            <Slider
                              value={[severity[symptom.id] || 3]}
                              onValueChange={(value) => updateSeverity(symptom.id, value)}
                              max={5}
                              min={1}
                              step={1}
                              className="w-full"
                            />
                            <div className="flex justify-between text-xs text-gray-400 mt-1">
                              <span>Mild</span>
                              <span>Severe</span>
                            </div>
                          </motion.div>
                        )}
                      </motion.button>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Selected Symptoms Summary */}
      {selectedSymptoms.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky bottom-4 z-10"
        >
          <Card className="bg-white/90 backdrop-blur-md border-purple-200 shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-purple-600" />
                Selected Symptoms ({selectedSymptoms.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {selectedSymptoms.map(symptomId => {
                  const symptom = symptomCategories
                    .flatMap(cat => cat.symptoms)
                    .find(s => s.id === symptomId);
                  const severityInfo = getSeverityLabel(severity[symptomId] || 3);
                  
                  return (
                    <Badge
                      key={symptomId}
                      className={`${severityInfo.color} bg-transparent border px-3 py-1`}
                    >
                      {symptom?.icon} {symptom?.name} - {severityInfo.label}
                    </Badge>
                  );
                })}
              </div>

              {/* Notes */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Additional Notes (Optional)
                </label>
                <Textarea
                  placeholder="How are you feeling? Any additional details about your symptoms..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[80px] border-gray-200 focus:border-purple-400"
                />
              </div>

              {/* Save Button */}
              <Button
                onClick={handleSaveLog}
                disabled={isLogging}
                className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 font-semibold"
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
                {isLogging ? 'Saving Symptoms...' : 'Save Symptom Log'}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Empty State */}
      {selectedSymptoms.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center py-8"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Select Your Symptoms</h3>
          <p className="text-gray-500 text-sm">
            Tap on the symptoms you're experiencing to start tracking your health patterns.
          </p>
        </motion.div>
      )}
    </div>
  );
}