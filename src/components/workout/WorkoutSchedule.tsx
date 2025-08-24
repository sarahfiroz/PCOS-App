import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

interface ScheduleDay {
  day: string;
  workout: string;
  completed: boolean;
}

interface WorkoutScheduleProps {
  schedule: ScheduleDay[];
}

export function WorkoutSchedule({ schedule }: WorkoutScheduleProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Schedule</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {schedule.map((day, index) => (
            <Card 
              key={index} 
              className={`border-l-4 ${
                day.completed ? 'border-l-green-500 bg-green-50' : 
                day.workout === 'Rest Day' ? 'border-l-gray-300' : 'border-l-orange-500'
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{day.day}</h4>
                    <p className="text-sm text-muted-foreground">{day.workout}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {day.workout !== 'Rest Day' && (
                      <Badge 
                        variant={day.completed ? 'default' : 'secondary'}
                        className={day.completed ? 'bg-green-100 text-green-700' : ''}
                      >
                        {day.completed ? 'Completed' : 'Pending'}
                      </Badge>
                    )}
                    {day.workout === 'Rest Day' && (
                      <Badge variant="outline">Rest</Badge>
                    )}
                    {!day.completed && day.workout !== 'Rest Day' && (
                      <Button size="sm" variant="outline">
                        Start
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}