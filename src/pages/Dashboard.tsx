import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  TrendingUp, 
  BookOpen, 
  Video,
  Calendar,
  Award,
  Clock,
  Users,
  ArrowRight,
  Play,
  Star
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Link } from "react-router-dom";
import { briefcase, fileText } from "lucide-react";

const Dashboard = () => {
  const [timeFrame, setTimeFrame] = useState('week');

  // Mock data for charts
  const skillProgressData = [
    { name: 'Week 1', value: 20 },
    { name: 'Week 2', value: 35 },
    { name: 'Week 3', value: 50 },
    { name: 'Week 4', value: 68 },
    { name: 'Week 5', value: 82 },
    { name: 'Week 6', value: 94 },
  ];

  const skillDistribution = [
    { name: 'Technical', value: 45, color: '#10A37F' },
    { name: 'Leadership', value: 25, color: '#6366F1' },
    { name: 'Communication', value: 20, color: '#F59E0B' },
    { name: 'Analytics', value: 10, color: '#EF4444' },
  ];

  const weeklyActivity = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 4.1 },
    { day: 'Fri', hours: 2.9 },
    { day: 'Sat', hours: 5.5 },
    { day: 'Sun', hours: 3.7 },
  ];

  const currentSkills = [
    { name: 'React Development', current: 85, target: 95, category: 'Technical' },
    { name: 'System Design', current: 60, target: 85, category: 'Technical' },
    { name: 'Team Leadership', current: 70, target: 90, category: 'Leadership' },
    { name: 'Public Speaking', current: 45, target: 75, category: 'Communication' },
  ];

  const upcomingMilestones = [
    { title: 'Complete React Advanced Course', date: '2024-06-20', progress: 75 },
    { title: 'System Design Interview Prep', date: '2024-06-25', progress: 30 },
    { title: 'Leadership Assessment', date: '2024-07-01', progress: 0 },
  ];

  const recentAchievements = [
    { title: 'React Certification', date: '2024-06-10', type: 'certificate' },
    { title: 'Interview Score: 92%', date: '2024-06-08', type: 'interview' },
    { title: 'Course Completion', date: '2024-06-05', type: 'course' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome back, Alex! 👋</h1>
            <p className="text-muted-foreground">Here's your career development progress</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="glass-card p-6 hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Overall Progress</p>
                  <p className="text-2xl font-bold text-openai-green">78%</p>
                </div>
                <Target className="text-openai-green" size={24} />
              </div>
              <Progress value={78} className="mt-3" />
            </Card>

            <Card className="glass-card p-6 hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Skills Mastered</p>
                  <p className="text-2xl font-bold text-openai-purple">12/18</p>
                </div>
                <Award className="text-openai-purple" size={24} />
              </div>
              <div className="flex items-center mt-3 space-x-2">
                <Star className="text-yellow-400" size={14} />
                <span className="text-xs text-muted-foreground">6 more to expert level</span>
              </div>
            </Card>

            <Card className="glass-card p-6 hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Week</p>
                  <p className="text-2xl font-bold text-blue-400">23.2h</p>
                </div>
                <Clock className="text-blue-400" size={24} />
              </div>
              <p className="text-xs text-muted-foreground mt-3">+5.3h from last week</p>
            </Card>

            <Card className="glass-card p-6 hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Interview Score</p>
                  <p className="text-2xl font-bold text-emerald-400">92%</p>
                </div>
                <TrendingUp className="text-emerald-400" size={24} />
              </div>
              <p className="text-xs text-muted-foreground mt-3">Latest practice session</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Skill Progress Chart */}
              <Card className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">Skill Development Progress</h3>
                  <div className="flex space-x-2">
                    {['week', 'month', 'year'].map((period) => (
                      <Button
                        key={period}
                        variant={timeFrame === period ? "secondary" : "ghost"}
                        size="sm"
                        onClick={() => setTimeFrame(period)}
                        className="capitalize"
                      >
                        {period}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={skillProgressData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="name" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#10A37F" 
                        strokeWidth={3}
                        dot={{ fill: '#10A37F', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Current Skills */}
              <Card className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-6">Current Skills Development</h3>
                <div className="space-y-6">
                  {currentSkills.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{skill.name}</h4>
                          <Badge variant="outline" className="text-xs">
                            {skill.category}
                          </Badge>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {skill.current}% / {skill.target}%
                        </span>
                      </div>
                      <div className="relative">
                        <Progress value={skill.current} className="h-2" />
                        <div 
                          className="absolute top-0 h-2 w-1 bg-openai-purple rounded-full"
                          style={{ left: `${skill.target}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Weekly Activity */}
              <Card className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-6">Weekly Learning Activity</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyActivity}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="day" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Bar dataKey="hours" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-openai-green/20 text-openai-green hover:bg-openai-green/30">
                    <Play size={16} className="mr-2" />
                    Continue Learning Path
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Video size={16} className="mr-2" />
                    Practice Interview
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Target size={16} className="mr-2" />
                    Take Skill Assessment
                  </Button>
                  <Link to="/jobs">
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <briefcase size={16} className="mr-2" />
                      Browse Jobs
                    </Button>
                  </Link>
                  <Link to="/resume-builder">
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <fileText size={16} className="mr-2" />
                      Resume Builder
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* Skill Distribution */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Skill Distribution</h3>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={skillDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={60}
                        dataKey="value"
                      >
                        {skillDistribution.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  {skillDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="text-muted-foreground">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Upcoming Milestones */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Upcoming Milestones</h3>
                <div className="space-y-4">
                  {upcomingMilestones.map((milestone, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-medium line-clamp-2">{milestone.title}</h4>
                        <Calendar size={14} className="text-muted-foreground mt-0.5" />
                      </div>
                      <p className="text-xs text-muted-foreground">{milestone.date}</p>
                      <Progress value={milestone.progress} className="h-1" />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Achievements */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Recent Achievements</h3>
                <div className="space-y-3">
                  {recentAchievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg bg-white/5">
                      <Award className="text-openai-green" size={16} />
                      <div>
                        <p className="text-sm font-medium">{achievement.title}</p>
                        <p className="text-xs text-muted-foreground">{achievement.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
