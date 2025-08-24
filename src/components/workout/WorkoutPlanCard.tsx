import React from 'react';
import { Dumbbell, Play, Target, Heart, Star, Home } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { pcosWorkoutBenefits, equipmentNeeded } from './workoutData';

interface WorkoutPlan {
  title: string;
  description: string;
  duration: string;
  frequency: string;
  difficulty: string;
  focus: string[];
  exercises: Array<{
    name: string;
    sets: number;
    reps: string;
    rest: string;
  }>;
}

interface WorkoutPlanCardProps {
  workoutPlans: Record<string, WorkoutPlan>;
  selectedPlan: string;
  setSelectedPlan: (plan: string) => void;
  completedWorkouts: string[];
  toggleWorkoutCompletion: (workoutId: string) => void;
}

export function WorkoutPlanCard({
  workoutPlans,
  selectedPlan,
  setSelectedPlan,
  completedWorkouts,
  toggleWorkoutCompletion
}: WorkoutPlanCardProps) {
  const currentPlan = workoutPlans[selectedPlan as keyof typeof workoutPlans];

  return (
    <div className="space-y-6">
      {/* Plan Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(workoutPlans).map(([key, plan]) => (
          <Card
            key={key}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedPlan === key ? 'ring-2 ring-orange-500 bg-orange-50' : ''
            }`}
            onClick={() => setSelectedPlan(key)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                {key === 'strength' && <Dumbbell className="w-5 h-5 text-orange-500" />}
                {key === 'cardio' && <Heart className="w-5 h-5 text-red-500" />}
                {key === 'yoga' && <Star className="w-5 h-5 text-purple-500" />}
                <h4 className="font-medium">{plan.title}</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{plan.description}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                <Badge variant="outline" className="text-xs">{plan.duration}</Badge>
                <Badge variant="outline" className="text-xs">{plan.frequency}</Badge>
                <Badge variant="outline" className="text-xs">{plan.difficulty}</Badge>
              </div>
              <div className="flex flex-wrap gap-1">
                {plan.focus.slice(0, 2).map((focus) => (
                  <Badge key={focus} variant="secondary" className="text-xs">
                    {focus}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Current Plan Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="w-5 h-5" />
                {currentPlan.title}
              </CardTitle>
              <p className="text-muted-foreground">{currentPlan.description}</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <Home className="w-4 h-4 mr-2" />
                Home Version
              </Button>
              <Button size="sm">
                <Play className="w-4 h-4 mr-2" />
                Start Workout
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-4">Exercises</h4>
              <div className="space-y-3">
                {currentPlan.exercises.map((exercise, index) => (
                  <Card key={index} className="border-l-4 border-l-orange-500">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium">{exercise.name}</h5>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleWorkoutCompletion(`${selectedPlan}-${index}`)}
                          className={completedWorkouts.includes(`${selectedPlan}-${index}`) ? 'bg-green-100' : ''}
                        >
                          {completedWorkouts.includes(`${selectedPlan}-${index}`) ? '✓' : '○'}
                        </Button>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                        <div>
                          <p className="font-medium">Sets</p>
                          <p>{exercise.sets}</p>
                        </div>
                        <div>
                          <p className="font-medium">Reps</p>
                          <p>{exercise.reps}</p>
                        </div>
                        <div>
                          <p className="font-medium">Rest</p>
                          <p>{exercise.rest || 'N/A'}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Plan Focus</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {currentPlan.focus.map((focus, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-orange-500" />
                        <span className="text-sm">{focus}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">PCOS Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    {pcosWorkoutBenefits[selectedPlan as keyof typeof pcosWorkoutBenefits]?.map((benefit, index) => (
                      <p key={index}>{benefit}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Equipment Needed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1 text-sm">
                    {equipmentNeeded[selectedPlan as keyof typeof equipmentNeeded]?.map((equipment, index) => (
                      <p key={index}>{equipment}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}