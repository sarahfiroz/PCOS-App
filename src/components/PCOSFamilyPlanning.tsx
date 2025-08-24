import React, { useState } from 'react';
import { Heart, Baby, TrendingUp, Calendar, Target, BookOpen, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';

export function PCOSFamilyPlanning() {
  const [trackingMode, setTrackingMode] = useState('ttc'); // ttc = trying to conceive

  const fertilityData = {
    ovulationPrediction: 'January 8-12, 2025',
    fertilityScore: 72,
    cycleRegularity: 68,
    hormonalBalance: 75,
    currentPhase: 'Luteal Phase'
  };

  const educationalContent = [
    {
      title: 'Understanding PCOS and Fertility',
      content: 'PCOS affects ovulation, but many women with PCOS can conceive with proper management.',
      readTime: '5 min read'
    },
    {
      title: 'Nutrition for PCOS Fertility',
      content: 'Learn about foods that support hormonal balance and improve fertility outcomes.',
      readTime: '7 min read'
    },
    {
      title: 'Exercise and PCOS',
      content: 'How the right exercise routine can help regulate cycles and improve fertility.',
      readTime: '6 min read'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl mb-2 flex items-center gap-2">
                <Heart className="w-6 h-6" />
                PCOS & Family Planning
              </h2>
              <p className="opacity-90">Specialized guidance for fertility and pregnancy with PCOS</p>
            </div>
            <Baby className="w-16 h-16 opacity-30" />
          </div>
        </CardContent>
      </Card>

      {/* Fertility Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8 text-pink-500" />
              <div>
                <p className="text-sm text-muted-foreground">Fertility Score</p>
                <p className="text-2xl">{fertilityData.fertilityScore}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Cycle Regularity</p>
                <p className="text-2xl">{fertilityData.cycleRegularity}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Hormonal Balance</p>
                <p className="text-2xl">{fertilityData.hormonalBalance}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Current Phase</p>
                <p className="text-sm">{fertilityData.currentPhase}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="fertility">Fertility Tracking</TabsTrigger>
          <TabsTrigger value="pregnancy">Pregnancy</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Fertility Window</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your predicted ovulation window is {fertilityData.ovulationPrediction}. 
                    Due to PCOS, timing may vary more than typical cycles.
                  </AlertDescription>
                </Alert>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Fertility Probability</span>
                      <span>{fertilityData.fertilityScore}%</span>
                    </div>
                    <Progress value={fertilityData.fertilityScore} className="h-2" />
                  </div>
                  
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>• Peak fertility: January 10-11, 2025</p>
                    <p>• Recommended timing: Every other day during window</p>
                    <p>• Use ovulation predictor kits for confirmation</p>
                  </div>
                </div>
                
                <Button className="w-full">Set Conception Reminders</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>PCOS Management Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Insulin Sensitivity</span>
                      <span>Improving</span>
                    </div>
                    <Progress value={78} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      Consistent low-GI diet and exercise routine showing results
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Hormonal Balance</span>
                      <span>Stable</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      Testosterone and LH levels within target range
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Weight Management</span>
                      <span>On Track</span>
                    </div>
                    <Progress value={82} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      5% weight loss achieved - continue current plan
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Personalized Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium mb-2">Nutrition Focus</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Continue your low-GI meal plan. Add more omega-3 rich foods.
                  </p>
                  <Button size="sm" variant="outline">View Meal Plan</Button>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-medium mb-2">Supplements</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Consider adding Inositol and Folic acid to support fertility.
                  </p>
                  <Button size="sm" variant="outline">Learn More</Button>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium mb-2">Lifestyle</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Maintain stress management and sleep hygiene practices.
                  </p>
                  <Button size="sm" variant="outline">View Tips</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fertility" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ovulation Tracking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Basal Body Temperature</label>
                    <div className="p-2 border rounded-md">
                      <input type="number" placeholder="36.5°C" className="w-full bg-transparent outline-none" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Cervical Mucus</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Dry</option>
                      <option>Sticky</option>
                      <option>Creamy</option>
                      <option>Egg White</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">LH Test Result</label>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Negative</Button>
                    <Button variant="outline" size="sm">Positive</Button>
                    <Button variant="outline" size="sm">Not Tested</Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Additional Notes</label>
                  <textarea className="w-full p-2 border rounded-md" rows={3} placeholder="Any symptoms, observations..."></textarea>
                </div>
                
                <Button className="w-full">Save Today's Data</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fertility Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 bg-gradient-to-b from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Fertility chart will appear here</p>
                    <p className="text-xs text-muted-foreground">Track for 2-3 cycles for patterns</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-between text-xs text-muted-foreground">
                  <span>Cycle Start: Dec 1</span>
                  <span>Predicted Ovulation: Jan 10</span>
                  <span>Expected Period: Jan 15</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pregnancy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preconception & Pregnancy with PCOS</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Baby className="h-4 w-4" />
                <AlertDescription>
                  Are you currently pregnant or trying to conceive? Let us know to customize your experience.
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Preconception Checklist</h4>
                  <div className="space-y-2">
                    {[
                      'Start taking folic acid (400-800mcg daily)',
                      'Maintain healthy weight (BMI 18.5-24.9)',
                      'Regular exercise routine established',
                      'Blood sugar levels optimized',
                      'Prenatal vitamins started',
                      'Partner health assessment completed'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">PCOS Pregnancy Risks</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• Gestational diabetes (increased monitoring needed)</p>
                    <p>• Pre-eclampsia (regular blood pressure checks)</p>
                    <p>• Miscarriage risk (early prenatal care important)</p>
                    <p>• Preterm birth (lifestyle management crucial)</p>
                  </div>
                  <Button size="sm" variant="outline">Schedule Preconception Visit</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="education" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {educationalContent.map((content, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <Badge variant="secondary" className="text-xs">{content.readTime}</Badge>
                  </div>
                  <CardTitle className="text-base">{content.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{content.content}</p>
                  <Button size="sm" variant="outline" className="mt-3">Read Article</Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Expert Q&A</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <p className="font-medium text-sm">Q: How long should I try to conceive before seeking help?</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    With PCOS, it's recommended to seek help after 6 months of trying, rather than the typical 12 months for couples without fertility issues.
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="font-medium text-sm">Q: What fertility treatments work best for PCOS?</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Lifestyle modifications, ovulation induction with medications like Clomid or Letrozole, and in some cases, assisted reproductive technologies.
                  </p>
                </div>
                <Button variant="outline">View All Q&A</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}