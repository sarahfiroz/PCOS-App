import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Volume2, VolumeX, Bot, ShoppingCart, Package, MapPin, ExternalLink, Pill } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

interface AIAvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  ingredient: string;
  ingredientInfo: {
    pros: string[];
    cons: string[];
    pcosNotes: string;
    pcosRating: number;
    category: string;
  };
}

export function AIAvatarModal({ isOpen, onClose, ingredient, ingredientInfo }: AIAvatarModalProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const speakText = (text: string) => {
    if (!speechEnabled || !window.speechSynthesis) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = window.speechSynthesis.getVoices().find(voice => 
      voice.name.includes('Female') || voice.name.includes('Woman') || voice.gender === 'female'
    ) || window.speechSynthesis.getVoices()[0];
    
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.volume = 0.8;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const fullNarration = `Let me tell you about ${ingredient} for PCOS management. 
    The benefits include: ${ingredientInfo.pros.join(', ')}. 
    However, please consider: ${ingredientInfo.cons.join(', ')}. 
    For PCOS specifically: ${ingredientInfo.pcosNotes}. 
    I rate this ingredient ${ingredientInfo.pcosRating} out of 5 stars for PCOS management.`;

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      // Start speaking after a brief delay for the animation
      const timer = setTimeout(() => {
        speakText(fullNarration);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      // Stop speaking when modal closes
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }
  }, [isOpen]);

  const toggleSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    } else {
      speakText(fullNarration);
    }
  };

  const handleAmazonOrder = () => {
    // Redirect to Amazon search for the ingredient
    const searchQuery = encodeURIComponent(`${ingredient} organic fresh`);
    window.open(`https://www.amazon.com/s?k=${searchQuery}&ref=nav_bb_sb`, '_blank');
    setShowOrderModal(false);
  };

  const handleLocalStoreOrder = () => {
    // This would typically detect user's region and redirect to appropriate local store
    // For Pakistan: Foodpanda, for US: Instacart, etc.
    const userRegion = 'pk'; // This would come from user data
    
    const storeUrls = {
      'pk': `https://www.foodpanda.pk/search?q=${encodeURIComponent(ingredient)}`,
      'us': `https://www.instacart.com/store/search?query=${encodeURIComponent(ingredient)}`,
      'uk': `https://www.tesco.com/groceries/en-GB/search?query=${encodeURIComponent(ingredient)}`,
      'de': `https://www.rewe.de/suche/?search=${encodeURIComponent(ingredient)}`,
      'ca': `https://www.loblaws.ca/search?search-bar=${encodeURIComponent(ingredient)}`,
    };

    const defaultUrl = storeUrls[userRegion as keyof typeof storeUrls] || storeUrls['us'];
    window.open(defaultUrl, '_blank');
    setShowOrderModal(false);
  };

  const avatarVariants = {
    hidden: { scale: 0, opacity: 0, y: 50 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 200, 
        damping: 20 
      }
    },
    speaking: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 0.5,
        repeat: Infinity,
        repeatType: "reverse" as const
      }
    }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.2, 1],
      opacity: [0.7, 0.3, 0.7],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "reverse" as const
      }
    }
  };

  // Order Options Modal Component
  const OrderModal = () => (
    <Dialog open={showOrderModal} onOpenChange={setShowOrderModal}>
      <DialogContent className="max-w-md mx-auto bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 border-2 border-blue-200">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
            Order {ingredient}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            Choose where you'd like to purchase this PCOS-friendly ingredient
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Amazon Option */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card 
              className="border-2 border-orange-200 hover:border-orange-400 transition-all duration-200 cursor-pointer group"
              onClick={handleAmazonOrder}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                      Order from Amazon
                    </h3>
                    <p className="text-sm text-gray-600">
                      Fast delivery • Wide selection • Prime benefits
                    </p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-orange-600 transition-colors" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Local Store Option */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card 
              className="border-2 border-green-200 hover:border-green-400 transition-all duration-200 cursor-pointer group"
              onClick={handleLocalStoreOrder}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 group-hover:text-green-600 transition-colors">
                      Local Store / Market
                    </h3>
                    <p className="text-sm text-gray-600">
                      Support local • Fresh produce • Same day delivery
                    </p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Cancel Button */}
          <Button
            onClick={() => setShowOrderModal(false)}
            variant="outline"
            className="w-full mt-4 border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Button>

          <p className="text-xs text-center text-gray-500 mt-2">
            💡 Prices and availability may vary by location
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
          <DialogHeader className="sr-only">
            <DialogTitle>AI Nutritionist Analysis for {ingredient}</DialogTitle>
            <DialogDescription>
              Get personalized PCOS-specific health analysis and voice-guided advice for {ingredient}. 
              Learn about the benefits, considerations, and PCOS management tips from our AI nutritionist.
            </DialogDescription>
          </DialogHeader>
          
          <div className="relative">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 rounded-full w-8 h-8 p-0"
              aria-label="Close AI Nutritionist Analysis"
            >
              <X className="w-4 h-4" />
            </Button>

            {/* Header with gradient */}
            <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white p-6 pb-12">
              <div className="flex items-center gap-3">
                <Bot className="w-6 h-6" />
                <div>
                  <h3 className="text-xl font-semibold">AI Nutritionist</h3>
                  <p className="text-purple-100">PCOS Specialist Analysis</p>
                </div>
              </div>
            </div>

            {/* Main Content Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 -mt-8">
              {/* Left Side - AI Avatar & Benefits */}
              <div className="lg:col-span-1 space-y-6">
                {/* Avatar Section */}
                <div className="flex justify-center">
                  <motion.div
                    variants={avatarVariants}
                    initial="hidden"
                    animate={isAnimating ? (isSpeaking ? "speaking" : "visible") : "hidden"}
                    className="relative"
                  >
                    {/* Pulse Effect */}
                    {isSpeaking && (
                      <motion.div
                        variants={pulseVariants}
                        animate="pulse"
                        className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full -z-10"
                        style={{ filter: 'blur(8px)' }}
                      />
                    )}
                    
                    {/* Avatar */}
                    <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                      <motion.div
                        animate={isSpeaking ? { 
                          scale: [1, 1.1, 1],
                          rotate: [0, 2, -2, 0] 
                        } : {}}
                        transition={{ 
                          duration: 0.6, 
                          repeat: isSpeaking ? Infinity : 0,
                          repeatType: "reverse"
                        }}
                      >
                        👩‍⚕️
                      </motion.div>
                    </div>
                  </motion.div>
                </div>

                {/* Audio Controls */}
                <div className="flex justify-center">
                  <Button
                    onClick={toggleSpeech}
                    variant="outline"
                    className="gap-2"
                    disabled={!speechEnabled}
                    aria-label={isSpeaking ? 'Stop audio analysis' : 'Play audio analysis'}
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-4 h-4" />
                        Stop Audio
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        {speechEnabled ? 'Play Audio Analysis' : 'Audio Not Available'}
                      </>
                    )}
                  </Button>
                </div>

                {/* Health Benefits */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="border-green-200 bg-green-50">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        Health Benefits
                      </h4>
                      <ul className="space-y-2">
                        {ingredientInfo.pros.map((pro, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            className="text-sm text-green-700 flex items-start gap-2"
                          >
                            <span className="text-green-500 mt-0.5">•</span>
                            {pro}
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Center - Ingredient Info */}
              <div className="lg:col-span-1 space-y-6">
                {/* Ingredient Header */}
                <div className="text-center">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">{ingredient}</h2>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Badge variant="outline" className="bg-purple-100 text-purple-700">
                      {ingredientInfo.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-muted-foreground">PCOS Rating:</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < ingredientInfo.pcosRating ? 'text-yellow-400' : 'text-gray-300'}>
                            ⭐
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* PCOS-Specific Notes */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                        <span className="text-purple-600">🎯</span>
                        PCOS-Specific Analysis
                      </h4>
                      <p className="text-sm text-purple-700 leading-relaxed">
                        {ingredientInfo.pcosNotes}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Order Product Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <Button
                    onClick={() => setShowOrderModal(true)}
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold rounded-xl shadow-lg"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Order This Product
                  </Button>
                </motion.div>
              </div>

              {/* Right Side - Considerations */}
              <div className="lg:col-span-1 space-y-6">
                {/* Considerations */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card className="border-orange-200 bg-orange-50">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-orange-800 mb-3 flex items-center gap-2">
                        <span className="text-orange-600">⚠</span>
                        Considerations
                      </h4>
                      <ul className="space-y-2">
                        {ingredientInfo.cons.map((con, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            className="text-sm text-orange-700 flex items-start gap-2"
                          >
                            <span className="text-orange-500 mt-0.5">•</span>
                            {con}
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Speaking Indicator */}
                <AnimatePresence>
                  {isSpeaking && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center justify-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Volume2 className="w-4 h-4 text-blue-600" />
                      </motion.div>
                      <span className="text-sm text-blue-700">AI Nutritionist is speaking...</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Order Modal */}
      <OrderModal />
    </>
  );
}