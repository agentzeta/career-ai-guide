import Navigation from '@/components/Navigation';
import VideoInterviewDemo from '@/components/interview/VideoInterviewDemo';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { 
  Video, 
  Mic, 
  Play, 
  Square,
  RotateCcw,
  TrendingUp,
  Clock,
  MessageSquare,
  User,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const InterviewPractice = () => {
  const navigate = useNavigate();

  const interviewTypes = [
    {
      id: 1,
      title: "Technical Interview",
      description: "Coding challenges and system design questions",
      duration: "45-60 minutes",
      difficulty: "Advanced",
      questions: 25,
      color: "emerald"
    },
    {
      id: 2,
      title: "Behavioral Interview",
      description: "STAR method and soft skills assessment",
      duration: "30-45 minutes", 
      difficulty: "Intermediate",
      questions: 15,
      color: "blue"
    },
    {
      id: 3,
      title: "Case Study",
      description: "Problem-solving and analytical thinking",
      duration: "60-90 minutes",
      difficulty: "Expert",
      questions: 8,
      color: "purple"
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
        return 'bg-red-50 text-red-600 border-red-200';
      case 'Advanced':
        return 'bg-orange-50 text-orange-600 border-orange-200';
      case 'Intermediate':
        return 'bg-yellow-50 text-yellow-600 border-yellow-200';
      default:
        return 'bg-green-50 text-green-600 border-green-200';
    }
  };

  const getTypeColor = (color: string) => {
    switch (color) {
      case 'emerald':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100';
      case 'blue':
        return 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100';
      case 'purple':
        return 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-emerald-600 mr-3" />
              <h1 className="text-4xl font-light text-gray-900">Interview Practice</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Master your interview skills with AI-powered feedback and real-time analysis
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Practice Area */}
            <div className="lg:col-span-2 space-y-8">
              {/* AI Video Interview Demo */}
              <VideoInterviewDemo />

              {/* Practice Session Card */}
              <Card className="border-0 shadow-sm bg-white p-8">
                <h3 className="text-2xl font-light text-gray-900 mb-8">Choose Your Practice Session</h3>
                
                <div className="space-y-4 mb-8">
                  {interviewTypes.map((type) => (
                    <div key={type.id} className={`p-6 rounded-xl border transition-all duration-200 cursor-pointer ${getTypeColor(type.color)}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <h4 className="text-lg font-medium">{type.title}</h4>
                            <Badge className={`border ${getDifficultyColor(type.difficulty)}`}>
                              {type.difficulty}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-4">{type.description}</p>
                          <div className="flex items-center space-x-6 text-sm text-gray-500">
                            <div className="flex items-center space-x-2">
                              <Clock size={16} />
                              <span>{type.duration}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MessageSquare size={16} />
                              <span>{type.questions} questions</span>
                            </div>
                          </div>
                        </div>
                        <Button className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-lg">
                          Start Practice
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Video Practice Interface */}
                <div className="border border-gray-200 rounded-xl p-8 bg-gray-50">
                  <div className="aspect-video bg-gray-900 rounded-lg mb-6 flex items-center justify-center">
                    <div className="text-center">
                      <Video className="mx-auto mb-3 text-white/60" size={64} />
                      <p className="text-white/80 text-lg">Ready to begin your practice session</p>
                      <p className="text-white/60 text-sm mt-1">Click "Start Recording" when you're ready</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-4">
                    <Button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg">
                      <Square size={18} className="mr-2" />
                      Start Recording
                    </Button>
                    <Button variant="outline" className="border-gray-300 px-6 py-3 rounded-lg">
                      <Mic size={18} className="mr-2" />
                      Test Audio
                    </Button>
                    <Button variant="outline" className="border-gray-300 px-6 py-3 rounded-lg">
                      <RotateCcw size={18} className="mr-2" />
                      Reset
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Recent Sessions */}
              <Card className="border-0 shadow-sm bg-white p-8">
                <h3 className="text-2xl font-light text-gray-900 mb-8">Recent Practice Sessions</h3>
                <div className="space-y-4">
                  {recentSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-6 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                          <Play className="text-emerald-600" size={20} />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{session.type} Interview</h4>
                          <p className="text-sm text-gray-500">{session.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-lg font-medium text-gray-900">{session.score}%</span>
                          <TrendingUp className="text-emerald-600" size={16} />
                        </div>
                        <p className="text-sm text-gray-500">{session.feedback}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Performance Stats */}
              <Card className="border-0 shadow-sm bg-white p-6">
                <h3 className="text-xl font-light text-gray-900 mb-6">Your Progress</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Sessions Completed</span>
                    <span className="text-xl font-medium text-gray-900">24</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Average Score</span>
                    <span className="text-xl font-medium text-emerald-600">85%</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Best Score</span>
                    <span className="text-xl font-medium text-blue-600">96%</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Practice Time</span>
                    <span className="text-xl font-medium text-gray-900">12.5h</span>
                  </div>
                </div>
              </Card>

              {/* Tips */}
              <Card className="border-0 shadow-sm bg-white p-6">
                <h3 className="text-xl font-light text-gray-900 mb-6">Pro Tips</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                    <p className="text-sm text-emerald-800">💡 Maintain eye contact with the camera</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <p className="text-sm text-blue-800">🗣️ Speak clearly and at a moderate pace</p>
                  </div>
                  <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                    <p className="text-sm text-purple-800">⏰ Take time to think before answering</p>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="border-0 shadow-sm bg-white p-6">
                <h3 className="text-xl font-light text-gray-900 mb-6">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start border-gray-300 hover:bg-gray-50">
                    <User size={16} className="mr-3" />
                    View Detailed Feedback
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-gray-300 hover:bg-gray-50">
                    <TrendingUp size={16} className="mr-3" />
                    Performance Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-gray-300 hover:bg-gray-50">
                    <MessageSquare size={16} className="mr-3" />
                    Question Bank
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center pt-16 border-t border-gray-200 mt-16">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
              onClick={() => navigate('/jobs')}
            >
              Find Jobs That Match Your Skills
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <p className="text-sm text-gray-500 mt-2">Ready to apply what you've practiced? Browse job opportunities</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InterviewPractice;
