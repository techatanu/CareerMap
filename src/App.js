import React, { useState, useEffect } from 'react';
import { User, BookOpen, MessageCircle, MapPin, Award, Target, Search, Filter, Star, Clock, Users, TrendingUp, ChevronRight, Menu, X, LogOut } from 'lucide-react';
import './App.css';

// Mock Data
const mockCareers = [
  { id: 1, title: 'Software Engineer', salary: '₹8-25 LPA', demand: 'High', growth: '22%', category: 'Technology' },
  { id: 2, title: 'Data Scientist', salary: '₹12-30 LPA', demand: 'Very High', growth: '31%', category: 'Technology' },
  { id: 3, title: 'Digital Marketing', salary: '₹4-15 LPA', demand: 'High', growth: '18%', category: 'Marketing' },
  { id: 4, title: 'Civil Engineer', salary: '₹5-18 LPA', demand: 'Medium', growth: '8%', category: 'Engineering' },
  { id: 5, title: 'Doctor', salary: '₹8-50 LPA', demand: 'High', growth: '15%', category: 'Healthcare' },
  { id: 6, title: 'Investment Banker', salary: '₹15-60 LPA', demand: 'Medium', growth: '10%', category: 'Finance' }
];

const mockColleges = [
  // Technical/Engineering Colleges
  { id: 1, name: 'IIT Delhi', location: 'Delhi', cutoff: '99.5%', courses: ['Computer Science', 'Mechanical', 'Electrical'], fees: '₹8.5L', type: 'Technical', ranking: 1, category: 'Engineering', specialties: ['AI/ML', 'Robotics', 'Data Science'] },
  { id: 2, name: 'IIT Bombay', location: 'Mumbai', cutoff: '99.8%', courses: ['Computer Science', 'Chemical', 'Aerospace'], fees: '₹8.5L', type: 'Technical', ranking: 2, category: 'Engineering', specialties: ['Software Engineering', 'Chemical Engineering'] },
  { id: 3, name: 'IIT Madras', location: 'Chennai', cutoff: '99.4%', courses: ['Computer Science', 'Mechanical', 'Ocean Engineering'], fees: '₹8.5L', type: 'Technical', ranking: 3, category: 'Engineering', specialties: ['Ocean Tech', 'Automotive'] },
  { id: 4, name: 'IIT Kanpur', location: 'Kanpur', cutoff: '99.2%', courses: ['Computer Science', 'Aerospace', 'Materials'], fees: '₹8.5L', type: 'Technical', ranking: 4, category: 'Engineering', specialties: ['Aerospace', 'Materials Science'] },
  { id: 5, name: 'BITS Pilani', location: 'Rajasthan', cutoff: '95%', courses: ['Computer Science', 'Electronics', 'Chemical'], fees: '₹20L', type: 'Technical', ranking: 5, category: 'Engineering', specialties: ['Software Development', 'Electronics'] },
  
  // MBA Colleges
  { id: 6, name: 'IIM Ahmedabad', location: 'Ahmedabad', cutoff: '99.5%', courses: ['MBA', 'PGPX', 'Executive MBA'], fees: '₹25L', type: 'MBA', ranking: 1, category: 'Management', specialties: ['Strategy', 'Finance', 'Marketing'] },
  { id: 7, name: 'IIM Bangalore', location: 'Bangalore', cutoff: '99.2%', courses: ['MBA', 'Executive MBA', 'EPGP'], fees: '₹24L', type: 'MBA', ranking: 2, category: 'Management', specialties: ['Technology Management', 'Operations'] },
  { id: 8, name: 'IIM Calcutta', location: 'Kolkata', cutoff: '98.8%', courses: ['MBA', 'Executive MBA'], fees: '₹22L', type: 'MBA', ranking: 3, category: 'Management', specialties: ['Finance', 'Analytics'] },
  { id: 9, name: 'ISB Hyderabad', location: 'Hyderabad', cutoff: 'GMAT 730+', courses: ['MBA', 'Executive MBA'], fees: '₹35L', type: 'MBA', ranking: 4, category: 'Management', specialties: ['Entrepreneurship', 'Consulting'] },
  { id: 10, name: 'XLRI Jamshedpur', location: 'Jamshedpur', cutoff: '95%', courses: ['MBA', 'Executive MBA'], fees: '₹20L', type: 'MBA', ranking: 5, category: 'Management', specialties: ['HR', 'Business Management'] },
  
  // Medical/Doctorate Colleges
  { id: 11, name: 'AIIMS Delhi', location: 'Delhi', cutoff: '99.9%', courses: ['MBBS', 'MD', 'MS', 'PhD'], fees: '₹5L', type: 'Medical', ranking: 1, category: 'Healthcare', specialties: ['Cardiology', 'Neurology', 'Oncology'] },
  { id: 12, name: 'AIIMS Mumbai', location: 'Mumbai', cutoff: '99.7%', courses: ['MBBS', 'MD', 'MS'], fees: '₹5L', type: 'Medical', ranking: 2, category: 'Healthcare', specialties: ['Surgery', 'Internal Medicine'] },
  { id: 13, name: 'JIPMER Puducherry', location: 'Puducherry', cutoff: '99.3%', courses: ['MBBS', 'MD', 'MS'], fees: '₹3L', type: 'Medical', ranking: 3, category: 'Healthcare', specialties: ['Pediatrics', 'Gynecology'] },
  { id: 14, name: 'CMC Vellore', location: 'Vellore', cutoff: '98%', courses: ['MBBS', 'MD', 'MS', 'PhD'], fees: '₹15L', type: 'Medical', ranking: 4, category: 'Healthcare', specialties: ['Cardiothoracic Surgery', 'Nephrology'] },
  { id: 15, name: 'AFMC Pune', location: 'Pune', cutoff: '97%', courses: ['MBBS', 'MD'], fees: '₹2L', type: 'Medical', ranking: 5, category: 'Healthcare', specialties: ['Military Medicine', 'Trauma Care'] },
  
  // Research/PhD Colleges
  { id: 16, name: 'IISc Bangalore', location: 'Bangalore', cutoff: 'GATE/NET', courses: ['PhD', 'MS Research', 'MTech'], fees: '₹2L', type: 'Research', ranking: 1, category: 'Research', specialties: ['Pure Sciences', 'Engineering Research'] },
  { id: 17, name: 'TIFR Mumbai', location: 'Mumbai', cutoff: 'Entrance Test', courses: ['PhD', 'MS'], fees: '₹1L', type: 'Research', ranking: 2, category: 'Research', specialties: ['Physics', 'Mathematics', 'Biology'] },
  { id: 18, name: 'ISI Kolkata', location: 'Kolkata', cutoff: 'Entrance Test', courses: ['PhD', 'MS'], fees: '₹1L', type: 'Research', ranking: 3, category: 'Research', specialties: ['Statistics', 'Mathematics', 'Computer Science'] },
  { id: 19, name: 'JNU Delhi', location: 'Delhi', cutoff: 'Entrance Test', courses: ['PhD', 'MPhil', 'MA'], fees: '₹50K', type: 'Research', ranking: 4, category: 'Research', specialties: ['Social Sciences', 'Languages', 'International Studies'] },
  { id: 20, name: 'IISER Pune', location: 'Pune', cutoff: 'JEE/NEET', courses: ['PhD', 'MS', 'BS-MS'], fees: '₹2L', type: 'Research', ranking: 5, category: 'Research', specialties: ['Biology', 'Chemistry', 'Physics'] }
];

const mockQuizQuestions = [
  {
    id: 1,
    question: "What type of activities do you enjoy most?",
    options: ["Solving complex problems", "Working with people", "Creating and designing", "Analyzing data"]
  },
  {
    id: 2,
    question: "Which work environment appeals to you?",
    options: ["Office/Corporate", "Laboratory/Research", "Outdoor/Field work", "Creative studio"]
  },
  {
    id: 3,
    question: "What motivates you the most?",
    options: ["High salary", "Making a difference", "Recognition", "Learning new things"]
  }
];

const mockScholarships = [
  { id: 1, name: 'Merit Scholarship', amount: '₹50,000', eligibility: '90%+ marks', deadline: '2025-03-15' },
  { id: 2, name: 'Need-based Aid', amount: '₹1,00,000', eligibility: 'Family income < ₹5L', deadline: '2025-04-30' },
  { id: 3, name: 'Sports Excellence', amount: '₹75,000', eligibility: 'State level sports', deadline: '2025-02-28' }
];

function CareerMap() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [quizProgress, setQuizProgress] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Logo Component
  const LogoComponent = ({ size = 32 }) => (
    <div className="flex items-center space-x-3">
      <div className="relative">
        <svg width={size} height={size} viewBox="0 0 40 40" className="text-indigo-600">
          <circle cx="20" cy="20" r="18" fill="currentColor" className="opacity-10" />
          <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-30" />
          <circle cx="20" cy="20" r="12" fill="currentColor" className="opacity-20" />
          <path d="M20 8 L24 16 L20 14 L16 16 Z" fill="currentColor" />
          <path d="M32 20 L24 16 L26 20 L24 24 Z" fill="currentColor" />
          <path d="M20 32 L16 24 L20 26 L24 24 Z" fill="currentColor" />
          <path d="M8 20 L16 24 L14 20 L16 16 Z" fill="currentColor" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        CareerMap
      </h1>
    </div>
  );

  // Authentication Component
  const AuthComponent = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ email: '', password: '', name: '' });
    
    const handleAuth = (e) => {
      e.preventDefault();
      
      if (!formData.email.trim() || !formData.password.trim()) {
        alert('Please enter email and password');
        return;
      }
      
      if (!isLogin && !formData.name.trim()) {
        alert('Please enter your name');
        return;
      }
      
      const userName = formData.name.trim() || formData.email.split('@')[0];
      
      setUser({
        name: userName,
        email: formData.email,
        quizTaken: false,
        recommendations: []
      });
      
      setIsAuthenticated(true);
      setCurrentView('dashboard');
    };
    
    const handleButtonClick = () => {
      handleAuth({ preventDefault: () => {} });
    };
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <LogoComponent size={48} />
            </div>
            <p className="text-gray-600 font-medium">Your AI-powered career companion</p>
          </div>
          
          <div className="space-y-4">
            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/70 backdrop-blur-sm transition-all"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            )}
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/70 backdrop-blur-sm transition-all"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/70 backdrop-blur-sm transition-all"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <button
              onClick={handleButtonClick}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </div>
          
          <div className="text-center mt-6">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-indigo-600 hover:text-purple-600 text-sm font-medium transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  // Navigation Component
  const Navigation = () => {
    const navItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Target },
      { id: 'quiz', label: 'Career Quiz', icon: BookOpen },
      { id: 'careers', label: 'Explore Careers', icon: TrendingUp },
      { id: 'colleges', label: 'Find Colleges', icon: MapPin },
      { id: 'scholarships', label: 'Scholarships', icon: Award },
      { id: 'chat', label: 'Expert Chat', icon: MessageCircle }
    ];
    
    return (
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <LogoComponent />
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    currentView === item.id
                      ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                  <User size={18} className="text-white" />
                </div>
                <span className="text-gray-700 font-medium">{user?.name}</span>
              </div>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <LogOut size={20} />
              </button>
              
              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
          
          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-gray-100 pt-4">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-2 p-3 rounded-xl transition-all duration-200 ${
                      currentView === item.id
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon size={18} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    );
  };
  
  // Dashboard Component
  const Dashboard = () => {
    return (
      <div className="space-y-8">
        {/* Welcome Hero Section */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 rounded-2xl text-white p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          <div className="relative">
            <h2 className="text-3xl font-bold mb-3">Welcome back, Champ! 👋</h2>
            <p className="text-indigo-100 text-lg">Ready to discover your perfect career path?</p>
          </div>
        </div>
        
        {/* Quick Actions Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
                <BookOpen className="text-blue-600" size={24} />
              </div>
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                {quizComplete ? 'Completed' : 'Start Now'}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 text-lg mb-2">Career Assessment</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              {quizComplete ? 'Great job! Review your personalized career matches.' : 'Discover careers that match your interests and skills perfectly.'}
            </p>
            <button
              onClick={() => setCurrentView('quiz')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-medium transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
            >
              {quizComplete ? 'View Results' : 'Take Assessment'}
            </button>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-50 rounded-xl group-hover:bg-green-100 transition-colors">
                <Target className="text-green-600" size={24} />
              </div>
              <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                5+ Matches
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 text-lg mb-2">Career Explorer</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              Explore high-demand careers with salary insights and growth projections.
            </p>
            <button
              onClick={() => setCurrentView('careers')}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl font-medium transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Explore Careers
            </button>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-50 rounded-xl group-hover:bg-purple-100 transition-colors">
                <MapPin className="text-purple-600" size={24} />
              </div>
              <span className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                20+ Colleges
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 text-lg mb-2">College Finder</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              Find top-ranked colleges that align with your career goals.
            </p>
            <button
              onClick={() => setCurrentView('colleges')}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-xl font-medium transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Find Colleges
            </button>
          </div>
        </div>
        
        {/* Progress & Insights */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 text-lg mb-4">Your Journey Progress</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Profile Created</p>
                  <p className="text-xs text-gray-500">Welcome to CareerMap!</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 ${quizComplete ? 'bg-green-100' : 'bg-yellow-100'} rounded-full flex items-center justify-center`}>
                  <div className={`w-2 h-2 ${quizComplete ? 'bg-green-600' : 'bg-yellow-500'} rounded-full`}></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Career Assessment</p>
                  <p className="text-xs text-gray-500">
                    {quizComplete ? 'Completed - View your matches!' : 'Take the quiz to get personalized recommendations'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">College Applications</p>
                  <p className="text-xs text-gray-500">Coming up next</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 text-lg mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => setCurrentView('scholarships')}
                className="w-full text-left p-4 hover:bg-gray-50 rounded-xl flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition-colors">
                    <Award size={16} className="text-orange-600" />
                  </div>
                  <span className="font-medium">Browse Scholarships</span>
                </div>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
              <button
                onClick={() => setCurrentView('chat')}
                className="w-full text-left p-4 hover:bg-gray-50 rounded-xl flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
                    <MessageCircle size={16} className="text-indigo-600" />
                  </div>
                  <span className="font-medium">Chat with AI Expert</span>
                </div>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
              <button
                onClick={() => setCurrentView('careers')}
                className="w-full text-left p-4 hover:bg-gray-50 rounded-xl flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-50 rounded-lg group-hover:bg-green-100 transition-colors">
                    <TrendingUp size={16} className="text-green-600" />
                  </div>
                  <span className="font-medium">View Trending Careers</span>
                </div>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Quiz Component
  const QuizComponent = () => {
    const handleQuizAnswer = (questionId, answer) => {
      const newAnswers = [...quizAnswers];
      newAnswers[questionId - 1] = answer;
      setQuizAnswers(newAnswers);
      
      if (quizProgress < mockQuizQuestions.length - 1) {
        setQuizProgress(quizProgress + 1);
      } else {
        setQuizComplete(true);
      }
    };
    
    if (quizComplete) {
      return (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Quiz Results</h2>
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-green-800 mb-4">Your Top Career Matches:</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Star className="text-yellow-500" size={20} />
                  <span className="text-lg">Software Engineer (95% match)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="text-yellow-500" size={20} />
                  <span className="text-lg">Data Scientist (88% match)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="text-yellow-500" size={20} />
                  <span className="text-lg">Product Manager (82% match)</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setCurrentView('careers')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-all hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Explore Career Details
            </button>
          </div>
        </div>
      );
    }
    
    const currentQuestion = mockQuizQuestions[quizProgress];
    
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Career Assessment</h2>
              <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                {quizProgress + 1} of {mockQuizQuestions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((quizProgress + 1) / mockQuizQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-8">{currentQuestion.question}</h3>
            <div className="space-y-4">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleQuizAnswer(currentQuestion.id, option)}
                  className="w-full text-left p-6 border-2 border-gray-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 group"
                >
                  <span className="font-medium text-gray-900 group-hover:text-indigo-700">{option}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Career Explorer Component
  const CareerExplorer = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    
    const categories = ['All', 'Technology', 'Healthcare', 'Engineering', 'Finance', 'Marketing'];
    
    const filteredCareers = mockCareers.filter(career => {
      const matchesSearch = career.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || career.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Explore Careers</h2>
          
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search careers..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <select
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCareers.map(career => (
              <div key={career.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200">
                <h3 className="font-semibold text-gray-900 text-lg mb-4">{career.title}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Salary:</span>
                    <span className="font-medium text-green-600">{career.salary}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Demand:</span>
                    <span className={`font-medium ${
                      career.demand === 'Very High' ? 'text-green-600' :
                      career.demand === 'High' ? 'text-blue-600' : 'text-yellow-600'
                    }`}>
                      {career.demand}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Growth:</span>
                    <span className="font-medium text-green-600">{career.growth}</span>
                  </div>
                </div>
                <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-xl font-medium transition-all hover:shadow-lg transform hover:-translate-y-0.5">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  // College Finder Component
  const CollegeFinder = () => {
    const [searchLocation, setSearchLocation] = useState('');
    const [selectedType, setSelectedType] = useState('All');
    const [showTopRanked, setShowTopRanked] = useState(false);
    
    const collegeTypes = ['All', 'Technical', 'MBA', 'Medical', 'Research'];
    
    const filteredColleges = mockColleges.filter(college => {
      const matchesLocation = college.location.toLowerCase().includes(searchLocation.toLowerCase()) ||
                             college.name.toLowerCase().includes(searchLocation.toLowerCase());
      const matchesType = selectedType === 'All' || college.type === selectedType;
      
      if (showTopRanked) {
        return matchesLocation && matchesType && college.ranking <= 5;
      }
      
      return matchesLocation && matchesType;
    }).sort((a, b) => a.ranking - b.ranking);
    
    const getTypeColor = (type) => {
      switch(type) {
        case 'Technical': return 'bg-blue-100 text-blue-800';
        case 'MBA': return 'bg-green-100 text-green-800';
        case 'Medical': return 'bg-red-100 text-red-800';
        case 'Research': return 'bg-purple-100 text-purple-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };
    
    const getCareerSuggestion = (type) => {
      switch(type) {
        case 'Technical': return 'Perfect for Software Engineer, Data Scientist careers';
        case 'MBA': return 'Ideal for Management, Consulting, Finance roles';
        case 'Medical': return 'Best for Doctor, Medical Research careers';
        case 'Research': return 'Great for PhD, Research Scientist positions';
        default: return '';
      }
    };
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Find Colleges</h2>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by college name or location..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>
            
            <select
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              {collegeTypes.map(type => (
                <option key={type} value={type}>{type === 'All' ? 'All Categories' : type + ' Colleges'}</option>
              ))}
            </select>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="topRanked"
                checked={showTopRanked}
                onChange={(e) => setShowTopRanked(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="topRanked" className="text-sm font-medium text-gray-700">
                Show only Top 5 ranked
              </label>
            </div>
          </div>
          
          {/* Quick Category Buttons */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <button
              onClick={() => setSelectedType('Technical')}
              className="p-6 bg-blue-50 border-2 border-blue-200 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <div className="text-center">
                <div className="font-semibold text-blue-800 mb-2">Engineering/Tech</div>
                <div className="text-sm text-blue-600">For Software, Data Science careers</div>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedType('MBA')}
              className="p-6 bg-green-50 border-2 border-green-200 rounded-xl hover:bg-green-100 transition-colors"
            >
              <div className="text-center">
                <div className="font-semibold text-green-800 mb-2">MBA Programs</div>
                <div className="text-sm text-green-600">For Management, Finance roles</div>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedType('Medical')}
              className="p-6 bg-red-50 border-2 border-red-200 rounded-xl hover:bg-red-100 transition-colors"
            >
              <div className="text-center">
                <div className="font-semibold text-red-800 mb-2">Medical/Healthcare</div>
                <div className="text-sm text-red-600">For Doctor, Medical careers</div>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedType('Research')}
              className="p-6 bg-purple-50 border-2 border-purple-200 rounded-xl hover:bg-purple-100 transition-colors"
            >
              <div className="text-center">
                <div className="font-semibold text-purple-800 mb-2">PhD/Research</div>
                <div className="text-sm text-purple-600">For Research Scientist roles</div>
              </div>
            </button>
          </div>
          
          {/* Results Summary */}
          <div className="mb-6 p-4 bg-gray-50 rounded-xl">
            <p className="text-gray-700">
              Showing <span className="font-semibold">{filteredColleges.length}</span> colleges
              {selectedType !== 'All' && <span> in <span className="font-semibold">{selectedType}</span> category</span>}
              {showTopRanked && <span> (Top 5 ranked only)</span>}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {filteredColleges.map(college => (
              <div key={college.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{college.name}</h3>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className={`px-3 py-1 text-xs rounded-full font-medium ${getTypeColor(college.type)}`}>
                        {college.type}
                      </span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">
                        Rank #{college.ranking}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span>{college.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cut-off:</span>
                    <span className="font-medium">{college.cutoff}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fees:</span>
                    <span className="font-medium">{college.fees}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <span className="text-gray-600 text-sm font-medium">Career Fit:</span>
                  <p className="text-sm text-green-700 mt-1">{getCareerSuggestion(college.type)}</p>
                </div>
                
                <div className="mb-4">
                  <span className="text-gray-600 text-sm font-medium">Popular Courses:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {college.courses.slice(0, 3).map(course => (
                      <span key={course} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mb-6">
                  <span className="text-gray-600 text-sm font-medium">Specialties:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {college.specialties.slice(0, 2).map(specialty => (
                      <span key={specialty} className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-xl font-medium transition-all hover:shadow-lg transform hover:-translate-y-0.5">
                  View Details & Apply
                </button>
              </div>
            ))}
          </div>
          
          {filteredColleges.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <MapPin size={48} className="mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">No colleges found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
            </div>
          )}
        </div>
      </div>
    );
  };
  
  // Scholarships Component
  const ScholarshipsComponent = () => {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Available Scholarships</h2>
          
          <div className="grid gap-6">
            {mockScholarships.map(scholarship => (
              <div key={scholarship.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{scholarship.name}</h3>
                    <p className="text-3xl font-bold text-green-600 mt-2">{scholarship.amount}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock size={16} />
                      <span>Deadline: {scholarship.deadline}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <span className="text-gray-600 text-sm font-medium">Eligibility:</span>
                  <p className="font-medium mt-1">{scholarship.eligibility}</p>
                </div>
                
                <button className="bg-green-600 hover:bg-green-700 text-white py-3 px-8 rounded-xl font-medium transition-all hover:shadow-lg transform hover:-translate-y-0.5">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  // Chat Component
  const ChatComponent = () => {
    const [newMessage, setNewMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    
    const initialMessages = chatMessages.length === 0 ? [
      { 
        id: 1, 
        text: "Hello! I'm your AI career counselor. I can help you with career guidance, college selection, skill development, and more. What would you like to know?", 
        sender: 'expert',
        timestamp: new Date().toLocaleTimeString()
      }
    ] : chatMessages;
    
    const sendMessage = (e) => {
      e.preventDefault();
      if (!newMessage.trim()) return;
      
      const userMessage = { 
        id: Date.now(), 
        text: newMessage.trim(), 
        sender: 'user',
        timestamp: new Date().toLocaleTimeString()
      };
      
      const updatedMessages = [...(chatMessages.length === 0 ? initialMessages : chatMessages), userMessage];
      setChatMessages(updatedMessages);
      setNewMessage('');
      setIsTyping(true);
      
      setTimeout(() => {
        const botResponse = generateExpertResponse(newMessage.trim());
        const expertMessage = { 
          id: Date.now() + 1, 
          text: botResponse, 
          sender: 'expert',
          timestamp: new Date().toLocaleTimeString()
        };
        
        setChatMessages([...updatedMessages, expertMessage]);
        setIsTyping(false);
      }, 1500);
    };
    
    const generateExpertResponse = (userMessage) => {
      const msg = userMessage.toLowerCase();
      
      if (msg.includes('career') || msg.includes('job') || msg.includes('profession')) {
        return "Great question about careers! Based on current market trends, here are some high-demand fields:\n\n• Technology (AI/ML, Data Science, Cybersecurity)\n• Healthcare (Digital Health, Telemedicine)\n• Finance (Fintech, Investment Analysis)\n• Renewable Energy & Sustainability\n\nWhat specific field interests you most? I can provide more detailed guidance.";
      }
      
      if (msg.includes('college') || msg.includes('university') || msg.includes('admission')) {
        return "College selection is crucial for your career path! Here's my advice:\n\n1. **Identify your career goal first** - This determines the type of college\n2. **Check rankings** - Use our college finder for top-ranked institutions\n3. **Consider location & fees** - Balance quality with affordability\n4. **Look at placement records** - Success rate of graduates\n\nWhich field are you targeting? Engineering, Medicine, MBA, or Research?";
      }
      
      if (msg.includes('skill') || msg.includes('prepare') || msg.includes('study')) {
        return "Skill development is key to career success! Here are essential skills by domain:\n\n**Technical:** Programming, Data Analysis, Cloud Computing\n**Business:** Communication, Leadership, Strategic Thinking\n**Healthcare:** Clinical Skills, Research Methods, Patient Care\n**General:** Problem-solving, Adaptability, Digital Literacy\n\nI recommend starting with online courses, certifications, and hands-on projects. What field would you like to develop skills in?";
      }
      
      if (msg.includes('salary') || msg.includes('pay') || msg.includes('money') || msg.includes('income')) {
        return "Salary expectations vary by field and experience. Here's a general overview:\n\n**Entry Level (0-2 years):**\n• Tech: ₹4-8 LPA\n• Finance: ₹3-6 LPA\n• Healthcare: ₹3-7 LPA\n\n**Mid Level (3-8 years):**\n• Tech: ₹8-25 LPA\n• Finance: ₹6-20 LPA\n• Healthcare: ₹8-30 LPA\n\nRemember, skills and performance matter more than just degrees. Focus on continuous learning!";
      }
      
      return "That's an interesting question! I'd be happy to help you with career planning. I can assist with:\n\n• **Career exploration** - Find the right path for you\n• **College selection** - Choose the best institution\n• **Skill development** - Build market-relevant skills\n• **Industry insights** - Latest trends and opportunities\n• **Interview preparation** - Get ready for your dream job\n\nWhat specific area would you like to explore further?";
    };
    
    const handleKeyPress = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(e);
      }
    };
    
    const displayMessages = chatMessages.length === 0 ? initialMessages : chatMessages;
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <MessageCircle size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">AI Career Expert</h2>
                <p className="text-indigo-100">Get personalized guidance and insights</p>
              </div>
            </div>
          </div>
          
          <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gray-50">
            {displayMessages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="max-w-xs lg:max-w-md">
                  {message.sender === 'expert' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">AI</span>
                      </div>
                      <span className="text-xs text-gray-500 font-medium">Career Expert</span>
                    </div>
                  )}
                  <div
                    className={`px-4 py-3 rounded-2xl shadow-sm ${
                      message.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-sm'
                        : 'bg-white text-gray-800 border rounded-bl-sm'
                    }`}
                  >
                    <div className="whitespace-pre-line text-sm leading-relaxed">
                      {message.text}
                    </div>
                    <div className={`text-xs mt-2 ${
                      message.sender === 'user' ? 'text-indigo-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-xs lg:max-w-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">AI</span>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">Career Expert is typing...</span>
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm border">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="border-t border-gray-200 bg-white p-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Ask about careers, colleges, skills, salaries..."
                  className="w-full px-6 py-4 pr-12 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={isTyping}
                />
              </div>
              <button
                onClick={sendMessage}
                disabled={isTyping || !newMessage.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white p-4 rounded-2xl transition-all flex items-center justify-center hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <MessageCircle size={20} />
              </button>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "What career is right for me?",
                "Top colleges for engineering",
                "Skills needed for data science",
                "Salary expectations in tech"
              ].map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setNewMessage(suggestion)}
                  className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main App Component
  if (!isAuthenticated) {
    return <AuthComponent />;
  }
  
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'quiz':
        return <QuizComponent />;
      case 'careers':
        return <CareerExplorer />;
      case 'colleges':
        return <CollegeFinder />;
      case 'scholarships':
        return <ScholarshipsComponent />;
      case 'chat':
        return <ChatComponent />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default CareerMap;