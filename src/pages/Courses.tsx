
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Users,
  Play,
  BookOpen,
  TrendingUp,
  Award
} from 'lucide-react';

const Courses = () => {
  const featuredCourses = [
    {
      id: 1,
      title: "Advanced React Development",
      provider: "Meta",
      instructor: "Jordan Walke",
      rating: 4.8,
      students: 125000,
      duration: "8 weeks",
      price: 79,
      level: "Advanced",
      image: "/placeholder.svg",
      skills: ["React", "JavaScript", "Redux"],
      description: "Master advanced React concepts including hooks, context, and performance optimization"
    },
    {
      id: 2,
      title: "System Design Interview Prep",
      provider: "Google",
      instructor: "Sarah Chen",
      rating: 4.9,
      students: 89000,
      duration: "6 weeks", 
      price: 99,
      level: "Expert",
      image: "/placeholder.svg",
      skills: ["System Design", "Architecture", "Scalability"],
      description: "Comprehensive guide to acing system design interviews at top tech companies"
    },
    {
      id: 3,
      title: "Machine Learning Fundamentals",
      provider: "Stanford",
      instructor: "Andrew Ng",
      rating: 4.9,
      students: 200000,
      duration: "10 weeks",
      price: 149,
      level: "Intermediate",
      image: "/placeholder.svg",
      skills: ["Python", "TensorFlow", "ML"],
      description: "Learn the fundamentals of machine learning with hands-on projects"
    },
    {
      id: 4,
      title: "Leadership in Tech",
      provider: "Harvard",
      instructor: "Lisa Kim",
      rating: 4.7,
      students: 45000,
      duration: "4 weeks",
      price: 129,
      level: "Intermediate",
      image: "/placeholder.svg",
      skills: ["Leadership", "Management", "Communication"],
      description: "Develop essential leadership skills for technical roles and team management"
    }
  ];

  const categories = [
    { name: "Programming", count: 1240, icon: "💻" },
    { name: "Data Science", count: 856, icon: "📊" },
    { name: "Design", count: 724, icon: "🎨" },
    { name: "Business", count: 932, icon: "💼" },
    { name: "Marketing", count: 567, icon: "📈" },
    { name: "Personal Development", count: 423, icon: "🚀" }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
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
            <h1 className="text-3xl font-bold mb-2">Course Library</h1>
            <p className="text-muted-foreground">Discover courses tailored to your learning path and career goals</p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <Input 
                placeholder="Search courses, skills, or instructors..." 
                className="pl-10 bg-white/5 border-white/10"
              />
            </div>
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter size={16} />
              <span>Filters</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Featured Courses */}
              <div>
                <h2 className="text-2xl font-semibold mb-6">Recommended for You</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredCourses.map((course) => (
                    <Card key={course.id} className="glass-card overflow-hidden hover-lift">
                      <div className="aspect-video bg-gradient-to-br from-openai-green/20 to-openai-purple/20 flex items-center justify-center">
                        <Play className="text-white" size={48} />
                      </div>
                      
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-2">
                          <Badge className={getLevelColor(course.level)}>
                            {course.level}
                          </Badge>
                          <span className="text-lg font-bold text-openai-green">${course.price}</span>
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-2 line-clamp-2">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{course.description}</p>
                        
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-4">
                          <div className="flex items-center space-x-1">
                            <Star className="text-yellow-400" size={12} />
                            <span>{course.rating}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users size={12} />
                            <span>{course.students.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock size={12} />
                            <span>{course.duration}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          {course.skills.map((skill, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">{course.instructor}</p>
                            <p className="text-xs text-muted-foreground">{course.provider}</p>
                          </div>
                          <Button className="bg-openai-green hover:bg-openai-green/90">
                            Enroll Now
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Popular This Week */}
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <TrendingUp className="text-openai-purple" size={24} />
                  <h2 className="text-2xl font-semibold">Trending This Week</h2>
                </div>
                <div className="space-y-4">
                  {featuredCourses.slice(0, 3).map((course, index) => (
                    <Card key={`trending-${course.id}`} className="glass-card p-4 hover-lift">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-openai-green/20 to-openai-purple/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-xl font-bold">#{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">{course.provider} • {course.instructor}</p>
                          <div className="flex items-center space-x-3 mt-1">
                            <div className="flex items-center space-x-1">
                              <Star className="text-yellow-400" size={12} />
                              <span className="text-xs">{course.rating}</span>
                            </div>
                            <Badge className={getLevelColor(course.level)} size="sm">
                              {course.level}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-openai-green">${course.price}</p>
                          <Button size="sm" variant="outline">View</Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Categories */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{category.icon}</span>
                        <span className="text-sm">{category.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{category.count}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* My Learning */}
              <Card className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-4">My Learning</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Courses Enrolled</span>
                    <span className="font-semibold">8</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Completed</span>
                    <span className="font-semibold text-openai-green">5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">In Progress</span>
                    <span className="font-semibold text-openai-purple">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Certificates</span>
                    <span className="font-semibold text-yellow-400">4</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <BookOpen size={16} className="mr-2" />
                  View My Courses
                </Button>
              </Card>

              {/* Achievement */}
              <Card className="glass-card p-6">
                <div className="text-center">
                  <Award className="mx-auto mb-3 text-openai-green" size={32} />
                  <h3 className="font-semibold mb-2">Learning Streak!</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    You've been learning for 7 days straight. Keep it up!
                  </p>
                  <Button className="w-full bg-openai-green/20 text-openai-green hover:bg-openai-green/30">
                    View Achievements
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

export default Courses;
