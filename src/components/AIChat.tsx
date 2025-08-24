import React, { useState } from "react";
import {
  MessageCircle,
  Send,
  Bot,
  User,
  Heart,
  Calendar,
  Utensils,
  Activity,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Alert, AlertDescription } from "./ui/alert";

interface ChatMessage {
  id: string;
  type: "user" | "ai";
  message: string;
  timestamp: Date;
  category?: string;
}

export function AIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "ai",
      message:
        "Hello! I'm your PCOS health assistant. I can help answer questions about menstrual health, PCOS management, nutrition, and lifestyle. What would you like to know?",
      timestamp: new Date(),
      category: "general",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    {
      text: "What foods help with PCOS symptoms?",
      category: "nutrition",
    },
    { text: "Why is my cycle irregular?", category: "cycle" },
    {
      text: "Best exercises for PCOS weight management?",
      category: "fitness",
    },
    {
      text: "How to improve fertility with PCOS?",
      category: "fertility",
    },
    {
      text: "Managing PCOS mood swings naturally",
      category: "mental-health",
    },
    {
      text: "What supplements help with PCOS?",
      category: "supplements",
    },
  ];

  const aiResponses: Record<string, string> = {
    nutrition:
      "For PCOS, focus on anti-inflammatory foods like leafy greens, fatty fish (salmon, sardines), and foods with low glycemic index. Avoid processed foods, excess sugar, and refined carbs. Consider adding cinnamon, spearmint tea, and foods rich in omega-3s to help with insulin sensitivity.",
    cycle:
      "PCOS can cause irregular cycles due to hormonal imbalances, particularly elevated androgen levels and insulin resistance. This affects ovulation timing. Lifestyle changes including regular exercise, stress management, and a balanced diet can help regulate cycles over time.",
    fitness:
      "Strength training and HIIT workouts are excellent for PCOS as they improve insulin sensitivity and help with weight management. Aim for 3-4 strength sessions per week, plus moderate cardio. Yoga and walking are great for stress reduction, which also helps hormonal balance.",
    fertility:
      "PCOS affects fertility, but many women conceive successfully. Key strategies include maintaining a healthy weight (even 5-10% weight loss can help), managing insulin levels through diet, taking inositol supplements, and working with a reproductive endocrinologist for ovulation induction if needed.",
    "mental-health":
      "PCOS can affect mood due to hormonal fluctuations and insulin resistance. Regular exercise, adequate sleep (7-9 hours), stress management techniques like meditation, and maintaining stable blood sugar levels can help. Don't hesitate to seek support from a mental health professional.",
    supplements:
      "Common helpful supplements for PCOS include inositol (especially myo-inositol), vitamin D, omega-3 fatty acids, chromium, and spearmint tea. Always consult with your healthcare provider before starting new supplements, especially if you're trying to conceive.",
  };

  const sendMessage = (messageText: string = inputMessage) => {
    if (!messageText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      message: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const category =
        quickQuestions.find(
          (q) =>
            q.text
              .toLowerCase()
              .includes(messageText.toLowerCase()) ||
            messageText.toLowerCase().includes(q.category),
        )?.category || "general";

      const response =
        aiResponses[category] ||
        "I understand your concern about PCOS management. While I can provide general information, it's important to consult with your healthcare provider for personalized medical advice. Is there a specific aspect of PCOS you'd like to learn more about?";

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        message: response,
        timestamp: new Date(),
        category,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case "nutrition":
        return <Utensils className="w-4 h-4" />;
      case "cycle":
        return <Calendar className="w-4 h-4" />;
      case "fitness":
        return <Activity className="w-4 h-4" />;
      case "fertility":
        return <Heart className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl mb-2 flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                AI Health Assistant
              </h2>
              <p className="opacity-90">
                Get instant answers about PCOS, menstrual
                health, and wellness
              </p>
            </div>
            <Bot className="w-16 h-16 opacity-30" />
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Alert>
        <MessageCircle className="h-4 w-4" />
        <AlertDescription>
          This AI assistant provides general health information
          and is not a substitute for professional medical
          advice. Always consult with your healthcare provider
          for personalized medical guidance.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                Chat with PCOS Assistant
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 pr-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] p-4 rounded-lg ${
                          message.type === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {message.type === "ai" ? (
                            <Bot className="w-5 h-5 mt-0.5 text-muted-foreground" />
                          ) : (
                            <User className="w-5 h-5 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <p className="text-sm">
                              {message.message}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs opacity-70">
                                {message.timestamp.toLocaleTimeString(
                                  [],
                                  {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  },
                                )}
                              </span>
                              {message.category && (
                                <Badge
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {getCategoryIcon(
                                    message.category,
                                  )}
                                  <span className="ml-1 capitalize">
                                    {message.category}
                                  </span>
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Bot className="w-5 h-5 text-muted-foreground" />
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                            <div
                              className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            />
                            <div
                              className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="flex gap-2 mt-4">
                <Input
                  value={inputMessage}
                  onChange={(e) =>
                    setInputMessage(e.target.value)
                  }
                  placeholder="Ask about PCOS, periods, nutrition, or health..."
                  onKeyPress={(e) =>
                    e.key === "Enter" && sendMessage()
                  }
                  disabled={isTyping}
                />
                <Button
                  onClick={() => sendMessage()}
                  disabled={!inputMessage.trim() || isTyping}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Questions & Features */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start h-auto p-3"
                    onClick={() => sendMessage(question.text)}
                    disabled={isTyping}
                  >
                    <div className="flex items-start gap-2 w-full">
                      {getCategoryIcon(question.category)}
                      <span className="text-sm">
                        {question.text}
                      </span>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Chat Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-sm">
                      Medically Vetted
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Responses based on medical research
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <Bot className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-sm">
                      Learning AI
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Improves with user interactions
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Heart className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-sm">
                      PCOS Specialized
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Tailored for PCOS management
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Chat History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">
                  Recent conversations:
                </div>
                <div className="space-y-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs"
                  >
                    "Managing insulin resistance..."
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs"
                  >
                    "Best time to exercise during cycle..."
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs"
                  >
                    "Spearmint tea benefits for PCOS..."
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}