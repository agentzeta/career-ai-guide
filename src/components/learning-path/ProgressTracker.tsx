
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <Card className="p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="text-green-600" size={20} />
            <span className="font-medium text-gray-900">Progress</span>
          </div>
          <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
            {completionPercentage}%
          </Badge>
        </div>
        <div className="space-y-3">
          <Progress value={completionPercentage} className="h-2" />
          <p className="text-sm text-gray-600 font-light">
            {completedLessons} of {totalLessons} lessons completed
          </p>
        </div>
      </Card>

      <Card className="p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Target className="text-blue-600" size={20} />
            <span className="font-medium text-gray-900">Weekly Goal</span>
          </div>
          <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
            {weeklyPercentage}%
          </Badge>
        </div>
        <div className="space-y-3">
          <Progress value={weeklyPercentage} className="h-2" />
          <p className="text-sm text-gray-600 font-light">
            {weeklyProgress} of {weeklyGoal} lessons this week
          </p>
        </div>
      </Card>

      <Card className="p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="text-orange-500" size={20} />
            <span className="font-medium text-gray-900">Streak</span>
          </div>
          <Badge variant="secondary" className="bg-orange-50 text-orange-700 border-orange-200">
            {currentStreak} days
          </Badge>
        </div>
        <div className="space-y-3">
          <p className="text-2xl font-light text-orange-500">{currentStreak}</p>
          <p className="text-sm text-gray-600 font-light">
            Days in a row
          </p>
        </div>
      </Card>

      <Card className="p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Clock className="text-purple-600" size={20} />
            <span className="font-medium text-gray-900">Time Spent</span>
          </div>
          <Badge variant="secondary" className="bg-purple-50 text-purple-700 border-purple-200">
            24h
          </Badge>
        </div>
        <div className="space-y-3">
          <p className="text-2xl font-light text-purple-600">24</p>
          <p className="text-sm text-gray-600 font-light">
            Hours this month
          </p>
        </div>
      </Card>
    </div>
  );
}
