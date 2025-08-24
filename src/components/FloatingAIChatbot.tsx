import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useDragControls, PanInfo } from 'motion/react';
import { MessageCircle, X, Send, Sparkles, Heart, Bot, Move } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

export function FloatingAIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi beauty! 💕 I'm your PCOS wellness assistant. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const dragControls = useDragControls();
  const chatbotRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "💊 PCOS medication guidance",
    "🍎 Meal planning tips",
    "🧘‍♀️ Stress management",
    "💃 Exercise routines",
    "🩸 Cycle questions"
  ];

  // Constrain position to viewport bounds
  const constrainPosition = (newX: number, newY: number) => {
    const padding = 20;
    const chatbotWidth = isOpen ? 320 : 80;
    const chatbotHeight = isOpen ? 400 : 80;
    
    const maxX = Math.max(padding, window.innerWidth - chatbotWidth - padding);
    const maxY = Math.max(padding, window.innerHeight - chatbotHeight - padding);
    
    return {
      x: Math.max(padding, Math.min(maxX, newX)),
      y: Math.max(padding, Math.min(maxY, newY))
    };
  };

  const handleDragEnd = (event: any, info: PanInfo) => {
    const newPosition = constrainPosition(
      position.x + info.offset.x,
      position.y + info.offset.y
    );
    setPosition(newPosition);
    setIsDragging(false);
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      type: 'user' as const,
      content: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's a great question! 💕 Based on PCOS research, I'd recommend focusing on anti-inflammatory foods like leafy greens, fatty fish, and berries.",
        "I understand your concern. 🌸 Here are some evidence-based suggestions: Regular exercise, stress management, and balanced nutrition can really help with PCOS symptoms.",
        "Let me help you with that! ✨ PCOS management typically involves a combination of lifestyle changes, proper nutrition, and sometimes medical intervention.",
        "Thank you for sharing! 💖 Many women with PCOS experience this. You're not alone, and there are effective strategies we can explore together."
      ];

      const botResponse = {
        id: messages.length + 2,
        type: 'bot' as const,
        content: responses[Math.floor(Math.random() * responses.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botResponse]);
    }, 1500);

    setMessage('');
  };

  const handleQuickQuestion = (question: string) => {
    setMessage(question);
    handleSendMessage();
  };

  // Initialize position to bottom-right corner
  useEffect(() => {
    const initializePosition = () => {
      const initialPosition = constrainPosition(
        window.innerWidth - 100,
        window.innerHeight - 140
      );
      setPosition(initialPosition);
    };

    // Set initial position after a short delay to ensure window dimensions are available
    setTimeout(initializePosition, 100);
    
    // Update position on window resize
    window.addEventListener('resize', initializePosition);
    return () => window.removeEventListener('resize', initializePosition);
  }, []);

  // Update constraints when open/closed state changes
  const getDragConstraints = () => {
    const padding = 20;
    const chatbotWidth = isOpen ? 320 : 80;
    const chatbotHeight = isOpen ? 400 : 80;
    
    return {
      left: padding,
      right: Math.max(padding, window.innerWidth - chatbotWidth - padding),
      top: padding,
      bottom: Math.max(padding, window.innerHeight - chatbotHeight - padding)
    };
  };

  return (
    <motion.div
      ref={chatbotRef}
      className="fixed z-[100] cursor-grab active:cursor-grabbing select-none"
      style={{ 
        x: position.x, 
        y: position.y,
        touchAction: 'none'
      }}
      drag
      dragControls={dragControls}
      dragConstraints={getDragConstraints()}
      dragElastic={0.1}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.05, rotate: 2, zIndex: 101 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 20 }}
    >
      {!isOpen ? (
        // Compact Floating Button
        <motion.div
          className="relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(true);
            }}
            className="w-16 h-16 bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 rounded-full shadow-2xl flex items-center justify-center text-white relative overflow-hidden"
            style={{
              boxShadow: '0 8px 32px rgba(236, 72, 153, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Animated background pulse */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <div className="relative z-10">
              <Bot className="w-8 h-8" />
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Sparkles className="w-2 h-2 text-white" />
              </motion.div>
            </div>
          </motion.button>

          {/* Drag Handle Indicator */}
          <AnimatePresence>
            {isDragging && (
              <motion.div
                className="absolute -top-2 -left-2 w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-pink-300"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                <Move className="w-3 h-3 text-pink-600" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced Tooltip */}
          <AnimatePresence>
            {!isDragging && !isOpen && (
              <motion.div
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-4 py-2 bg-gray-900 text-white text-sm rounded-xl whitespace-nowrap shadow-xl"
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ delay: 3 }}
              >
                💬 Chat with AI Assistant
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-gray-900" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        // Expanded Chat Interface
        <motion.div
          className="w-80 h-96 max-h-[85vh] relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Card className="h-full bg-gradient-to-br from-white via-pink-50 to-purple-50 border-2 border-pink-200 shadow-2xl overflow-hidden">
            {/* Draggable Header */}
            <CardHeader 
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 text-white p-4 cursor-grab active:cursor-grabbing relative"
              onPointerDown={(e) => {
                dragControls.start(e);
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      AI Assistant
                      <Move className="w-4 h-4 opacity-70" />
                    </CardTitle>
                    <div className="flex items-center gap-2 text-pink-100">
                      <motion.div 
                        className="w-2 h-2 bg-green-400 rounded-full"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="text-sm">Online & Ready</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  className="text-white hover:bg-white/20 rounded-full w-8 h-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4" style={{ height: 'calc(100% - 140px)' }}>
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] rounded-2xl p-3 ${
                      msg.type === 'user'
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                        : 'bg-white border border-pink-200 text-gray-800 shadow-sm'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                      <p className={`text-xs mt-1 ${
                        msg.type === 'user' ? 'text-pink-100' : 'text-gray-500'
                      }`}>
                        {msg.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Quick Questions */}
              {messages.length <= 2 && (
                <motion.div 
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  <p className="text-sm text-gray-600 text-center font-medium">💡 Quick Questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.map((question, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handleQuickQuestion(question)}
                        className="text-xs bg-gradient-to-r from-pink-100 to-purple-100 hover:from-pink-200 hover:to-purple-200 text-pink-700 px-3 py-2 rounded-full border border-pink-200 transition-all duration-200 font-medium"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.2 + index * 0.1 }}
                      >
                        {question}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </CardContent>

            {/* Input */}
            <div className="p-4 bg-white border-t border-pink-200">
              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask me anything about PCOS... 💕"
                  className="flex-1 border-pink-200 focus:border-pink-400 bg-pink-50/50 rounded-xl"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  size="sm"
                  className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 rounded-xl disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-center gap-2 mt-3">
                <Badge variant="outline" className="text-xs text-pink-600 border-pink-300 bg-pink-50">
                  <Heart className="w-3 h-3 mr-1" />
                  PCOS Specialized
                </Badge>
                <Badge variant="outline" className="text-xs text-purple-600 border-purple-300 bg-purple-50">
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI Powered
                </Badge>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}