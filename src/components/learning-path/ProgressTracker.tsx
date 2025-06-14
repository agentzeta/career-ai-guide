
import React from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Target, TrendingUp } from "lucide-react";

interface ProgressTrackerProps {
  totalLessons: number;
  completedLessons: number;
  currentStreak: number;
  weeklyGoal: number;
  weeklyProgress: number;
}

export default function ProgressTracker({
  totalLessons,
  completedLessons,
  currentStreak,
  weeklyGoal,
  weeklyProgress
}: ProgressTrackerProps) {
  const completionPercentage = Math.round((completedLessons / totalLessons) * 100);
  const weeklyPercentage = Math.round((weeklyProgress / weeklyGoal) * 100);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Card className="p-4 bg-white/5 border-white/10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <CheckCircle className="text-openai-green" size={20} />
            <span className="font-medium">Progress</span>
          </div>
          <Badge variant="secondary">{completionPercentage}%</Badge>
        </div>
        <div className="space-y-2">
          <Progress value={completionPercentage} className="h-2" />
          <p className="text-sm text-muted-foreground">
            {completedLessons} of {totalLessons} lessons completed
          </p>
        </div>
      </Card>

      <Card className="p-4 bg-white/5 border-white/10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Target className="text-openai-purple" size={20} />
            <span className="font-medium">Weekly Goal</span>
          </div>
          <Badge variant="secondary">{weeklyPercentage}%</Badge>
        </div>
        <div className="space-y-2">
          <Progress value={weeklyPercentage} className="h-2" />
          <p className="text-sm text-muted-foreground">
            {weeklyProgress} of {weeklyGoal} lessons this week
          </p>
        </div>
      </Card>

      <Card className="p-4 bg-white/5 border-white/10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="text-orange-500" size={20} />
            <span className="font-medium">Streak</span>
          </div>
          <Badge variant="secondary">{currentStreak} days</Badge>
        </div>
        <div className="space-y-2">
          <p className="text-lg font-bold text-orange-500">{currentStreak}</p>
          <p className="text-sm text-muted-foreground">
            Days in a row
          </p>
        </div>
      </Card>

      <Card className="p-4 bg-white/5 border-white/10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Clock className="text-blue-500" size={20} />
            <span className="font-medium">Time Spent</span>
          </div>
          <Badge variant="secondary">24h</Badge>
        </div>
        <div className="space-y-2">
          <p className="text-lg font-bold text-blue-500">24</p>
          <p className="text-sm text-muted-foreground">
            Hours this month
          </p>
        </div>
      </Card>
    </div>
  );
}
