
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Video, 
  Mic, 
  Play, 
  Square,
  RotateCcw,
  TrendingUp,
  Clock,
  MessageSquare,
  User
} from 'lucide-react';

const InterviewPractice = () => {
  const interviewTypes = [
    {
      id: 1,
      title: "Technical Interview",
      description: "Coding challenges and system design questions",
      duration: "45-60 minutes",
      difficulty: "Advanced",
      questions: 25,
      color: "bg-openai-green/20 text-openai-green"
    },
    {
      id: 2,
      title: "Behavioral Interview",
      description: "STAR method and soft skills assessment",
      duration: "30-45 minutes", 
      difficulty: "Intermediate",
      questions: 15,
      color: "bg-openai-purple/20 text-openai-purple"
    },
    {
      id: 3,
      title: "Case Study",
      description: "Problem-solving and analytical thinking",
      duration: "60-90 minutes",
      difficulty: "Expert",
      questions: 8,
      color: "bg-blue-400/20 text-blue-400"
    }
  ];

  const recentSessions = [
    {
      id: 1,
      type: "Technical",
      date: "2024-06-12",
      score: 92,
      feedback: "Excellent problem-solving approach"
    },
    {
      id: 2,
      type: "Behavioral", 
      date: "2024-06-10",
      score: 78,
      feedback: "Good storytelling, improve eye contact"
    },
    {
      id: 3,
      type: "Case Study",
      date: "2024-06-08",
      score: 85,
      feedback: "Strong analytical skills demonstrated"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Expert':
        return 'bg-red-500/20 text-red-400';
      case 'Advanced':
        return 'bg-orange-500/20 text-orange-400';
      case 'Intermediate':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-green-500/20 text-green-400';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Interview Practice</h1>
            <p className="text-muted-foreground">Practice with AI-powered feedback and real-time analysis</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Practice Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Practice Session Card */}
              <Card className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-4">Start New Practice Session</h3>
                
                <div className="space-y-4 mb-6">
                  {interviewTypes.map((type) => (
                    <div key={type.id} className="flex items-center justify-between p-4 rounded-lg border border-white/10 hover:bg-white/5 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-medium">{type.title}</h4>
                          <Badge className={getDifficultyColor(type.difficulty)}>
                            {type.difficulty}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{type.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Clock size={12} />
                            <span>{type.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageSquare size={12} />
                            <span>{type.questions} questions</span>
                          </div>
                        </div>
                      </div>
                      <Button className={type.color}>
                        Start Practice
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Video Practice Interface */}
                <div className="border border-white/10 rounded-lg p-6 bg-black/20">
                  <div className="aspect-video bg-black/40 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <Video className="mx-auto mb-2 text-muted-foreground" size={48} />
                      <p className="text-muted-foreground">Click "Start Recording" to begin practice</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-4">
                    <Button className="bg-red-500 hover:bg-red-600">
                      <Square size={16} className="mr-2" />
                      Start Recording
                    </Button>
                    <Button variant="outline" disabled>
                      <Mic size={16} className="mr-2" />
                      Mic Check
                    </Button>
                    <Button variant="outline" disabled>
                      <RotateCcw size={16} className="mr-2" />
                      Retake
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Recent Sessions */}
              <Card className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-4">Recent Practice Sessions</h3>
                <div className="space-y-4">
                  {recentSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-openai-green/20 flex items-center justify-center">
                          <Play className="text-openai-green" size={16} />
                        </div>
                        <div>
                          <h4 className="font-medium">{session.type} Interview</h4>
                          <p className="text-sm text-muted-foreground">{session.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm font-medium">Score: {session.score}%</span>
                          <TrendingUp className="text-openai-green" size={14} />
                        </div>
                        <p className="text-xs text-muted-foreground">{session.feedback}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Performance Stats */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Sessions Completed</span>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Score</span>
                    <span className="font-semibold text-openai-green">85%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Best Score</span>
                    <span className="font-semibold text-openai-purple">96%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Practice Time</span>
                    <span className="font-semibold">12.5h</span>
                  </div>
                </div>
              </Card>

              {/* Tips */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Interview Tips</h3>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-openai-green/10 border border-openai-green/20">
                    <p className="text-sm">💡 Maintain eye contact with the camera</p>
                  </div>
                  <div className="p-3 rounded-lg bg-openai-purple/10 border border-openai-purple/20">
                    <p className="text-sm">🗣️ Speak clearly and at a moderate pace</p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-400/10 border border-blue-400/20">
                    <p className="text-sm">⏰ Take time to think before answering</p>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <User size={16} className="mr-2" />
                    View Detailed Feedback
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp size={16} className="mr-2" />
                    Performance Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare size={16} className="mr-2" />
                    Question Bank
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InterviewPractice;
