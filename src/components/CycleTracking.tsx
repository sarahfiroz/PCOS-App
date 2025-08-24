import React, { useState } from 'react';
import { Calendar, TrendingUp, Heart, Droplets, Moon, Sun, Brain, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Calendar as CalendarComponent } from './ui/calendar';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function CycleTracking() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [activeTab, setActiveTab] = useState('overview');
  
  const cycleData = {
    currentDay: 18,
    averageCycle: 32,
    nextPeriod: 12,
    fertilityWindow: 'Low',
    phase: 'Luteal Phase'
  };

  const symptoms = [
    { name: 'Cramps', severity: 'Mild', icon: Activity },
    { name: 'Bloating', severity: 'Moderate', icon: Heart },
    { name: 'Mood Changes', severity: 'High', icon: Brain },
    { name: 'Fatigue', severity: 'Moderate', icon: Moon },
  ];

  const cycleHistory = [
    { month: 'Nov 2024', length: 31, regularity: 'Regular' },
    { month: 'Oct 2024', length: 29, regularity: 'Regular' },
    { month: 'Sep 2024', length: 34, regularity: 'Irregular' },
    { month: 'Aug 2024', length: 32, regularity: 'Regular' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Cycle Tracking
              </CardTitle>
              <p className="text-muted-foreground">Track your menstrual cycle and predict patterns</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Current Phase</p>
              <Badge className="bg-purple-100 text-purple-700">{cycleData.phase}</Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Cycle Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-pink-50 to-rose-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-pink-600" />
              <div>
                <p className="text-sm text-muted-foreground">Current Day</p>
                <p className="text-2xl font-semibold">{cycleData.currentDay}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-50 to-violet-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Average Cycle</p>
                <p className="text-2xl font-semibold">{cycleData.averageCycle} days</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Droplets className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Next Period</p>
                <p className="text-2xl font-semibold">{cycleData.nextPeriod} days</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-emerald-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Fertility</p>
                <p className="text-lg font-semibold">{cycleData.fertilityWindow}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
        {['overview', 'log', 'history', 'predictions'].map((tab) => (
          <Button
            key={tab}
            variant={activeTab === tab ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab(tab)}
            className="capitalize"
          >
            {tab}
          </Button>
        ))}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Cycle Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Today's Symptoms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {symptoms.map((symptom, index) => {
                const Icon = symptom.icon;
                const severityColors = {
                  'Mild': 'bg-green-100 text-green-700',
                  'Moderate': 'bg-yellow-100 text-yellow-700',
                  'High': 'bg-red-100 text-red-700'
                };
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                      <span>{symptom.name}</span>
                    </div>
                    <Badge className={severityColors[symptom.severity as keyof typeof severityColors]}>
                      {symptom.severity}
                    </Badge>
                  </div>
                );
              })}
              <Button className="w-full mt-4">Add Symptom</Button>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'log' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Log Period</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Period Start Date</Label>
                <Button variant="outline" className="w-full justify-start">
                  Select Date
                </Button>
              </div>
              
              <div className="space-y-2">
                <Label>Flow Intensity</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select intensity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="heavy">Heavy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Mood</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="How are you feeling?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="great">Great</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="okay">Okay</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="anxious">Anxious</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Additional Notes</Label>
                <Textarea 
                  placeholder="Any additional symptoms, notes, or observations..."
                  rows={3}
                />
              </div>
              
              <Button className="w-full">Save Entry</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>PCOS Symptom Tracker</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Acne</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <Button
                        key={level}
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0"
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Hair Loss</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <Button
                        key={level}
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0"
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Hirsutism</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <Button
                        key={level}
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0"
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Weight Changes</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <Button
                        key={level}
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0"
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              
              <Button className="w-full">Save PCOS Symptoms</Button>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'history' && (
        <Card>
          <CardHeader>
            <CardTitle>Cycle History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cycleHistory.map((cycle, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{cycle.month}</h4>
                    <p className="text-sm text-muted-foreground">{cycle.length} days cycle</p>
                  </div>
                  <Badge variant={cycle.regularity === 'Regular' ? 'default' : 'secondary'}>
                    {cycle.regularity}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'predictions' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Predictions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium mb-2">Next Period Prediction</h4>
                <p className="text-sm">Based on your PCOS pattern, your next period is likely to start on <strong>December 30, 2024</strong> (±2 days)</p>
                <div className="mt-2">
                  <p className="text-xs text-muted-foreground">Confidence: 78%</p>
                  <Progress value={78} className="mt-1" />
                </div>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-medium mb-2">Ovulation Window</h4>
                <p className="text-sm">Due to PCOS, ovulation may be irregular. Predicted fertile window: <strong>January 8-12, 2025</strong></p>
                <div className="mt-2">
                  <p className="text-xs text-muted-foreground">Confidence: 65%</p>
                  <Progress value={65} className="mt-1" />
                </div>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium mb-2">Cycle Insights</h4>
                <p className="text-sm">Your cycle regularity has improved 23% over the past 3 months. Continue with your current lifestyle management!</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}