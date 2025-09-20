



import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  Book, 
  User, 
  Menu, 
  X, 
  LogIn, 
  LogOut, 
  Home, 
  MessageSquare, 
  Award, 
  CheckCircle, 
  Clock, 
  ArrowRight,
  ArrowLeft,
  Search,
  Plus,
  Trophy,
  TrendingUp,
  BookOpen
} from 'lucide-react';

// Context for authentication
const AuthContext = createContext();

// Mock API functions (replace with actual API calls)
const api = {
  baseURL: 'http://localhost:5000/api',
  
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
      },
      ...options
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.message || 'Request failed');
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Auth endpoints
  login: (credentials) => api.request('/auth/login', {
    method: 'POST',
    body: credentials
  }),

  register: (userData) => api.request('/auth/register', {
    method: 'POST',
    body: userData
  }),

  // Veda endpoints
  getVedas: () => api.request('/vedas'),
  getVeda: (id) => api.request(`/vedas/${id}`),
  updateProgress: (vedaId, data) => api.request(`/vedas/${vedaId}/progress`, {
    method: 'POST',
    body: data
  }),

  // Q&A endpoints
  getQAThreads: (params) => {
    const query = new URLSearchParams(params).toString();
    return api.request(`/qa${query ? `?${query}` : ''}`);
  },
  
  createQAThread: (data) => api.request('/qa', {
    method: 'POST',
    body: data
  }),

  // User endpoints
  getProfile: () => api.request('/user/profile'),
  getDashboardStats: () => api.request('/dashboard/stats')
};

// Auth Provider Component
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (
      token && 
      userData && 
      userData !== "undefined" // Prevent parsing the string "undefined"
    ) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await api.login(credentials);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      setUser(response.user);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.register(userData);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      setUser(response.user);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// Header Component
const Header = ({ currentPage, onNavigate, onToggleMenu }) => {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Book className="h-8 w-8" />
            <h1 className="text-2xl font-bold">RaysVeda</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`flex items-center space-x-1 px-3 py-2 rounded transition ${
                currentPage === 'home' ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </button>

            {user && (
              <>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`flex items-center space-x-1 px-3 py-2 rounded transition ${
                    currentPage === 'dashboard' ? 'bg-white/20' : 'hover:bg-white/10'
                  }`}
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => onNavigate('qa')}
                  className={`flex items-center space-x-1 px-3 py-2 rounded transition ${
                    currentPage === 'qa' ? 'bg-white/20' : 'hover:bg-white/10'
                  }`}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Q&A</span>
                </button>
              </>
            )}
          </nav>

          {/* User Menu / Auth */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-white/10 px-3 py-2 rounded-full hover:bg-white/20 transition"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:inline">{user.username}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-1 z-50">
                    <button
                      onClick={() => {
                        onNavigate('profile');
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </button>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center space-x-2 text-red-600"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="flex items-center space-x-1 bg-white text-orange-600 px-4 py-2 rounded-full hover:bg-gray-100 transition font-medium"
              >
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={onToggleMenu}
              className="md:hidden p-2 rounded hover:bg-white/10 transition"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Home Page Component
const HomePage = ({ onNavigate }) => {
  const { user } = useAuth();

  const features = [
    {
      title: "Chapter-Wise Study",
      description: "Dive into Vedas chapter by chapter with progress tracking",
      icon: <BookOpen className="h-8 w-8 text-orange-500" />
    },
    {
      title: "Philosophical Insights",
      description: "Expert breakdowns of deep concepts and meanings",
      icon: <Book className="h-8 w-8 text-orange-500" />
    },
    {
      title: "Life Applications",
      description: "Practical ways to apply Vedic wisdom in modern life",
      icon: <Trophy className="h-8 w-8 text-orange-500" />
    },
    {
      title: "Q&A Sessions",
      description: "Interactive forums for questions and discussions",
      icon: <MessageSquare className="h-8 w-8 text-orange-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Unlock the Wisdom of <span className="text-yellow-300">Vedas</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Embark on a spiritual journey through ancient scriptures with modern learning tools
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!user ? (
              <>
                <button
                  onClick={() => onNavigate('register')}
                  className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
                >
                  Start Learning Free
                </button>
                <button
                  onClick={() => onNavigate('login')}
                  className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-orange-600 transition"
                >
                  Login
                </button>
              </>
            ) : (
              <button
                onClick={() => onNavigate('dashboard')}
                className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
              >
                Go to Dashboard
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose RaysVeda?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition transform hover:scale-105">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-lg opacity-90">Active Learners</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-lg opacity-90">Complete Vedas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-lg opacity-90">Completion Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Login/Register Component
const AuthPage = ({ isLogin, onNavigate }) => {
  const { login, register } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        await login({ email: formData.email, password: formData.password });
      } else {
        if (formData.password !== formData.confirmPassword) {
          throw new Error('Passwords do not match');
        }
        await register({
          username: formData.username,
          email: formData.email,
          password: formData.password
        });
      }
      onNavigate('dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <Book className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800">
            {isLogin ? 'Welcome Back' : 'Join RaysVeda'}
          </h2>
          <p className="text-gray-600 mt-2">
            {isLogin ? 'Continue your spiritual journey' : 'Start your Vedic learning path'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={formData.username}
                onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Enter your username"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your password"
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Confirm your password"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition disabled:opacity-50"
          >
            {loading ? 'Please wait...' : (isLogin ? 'Login' : 'Create Account')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => onNavigate(isLogin ? 'register' : 'login')}
              className="text-orange-600 hover:text-orange-700 font-semibold"
            >
              {isLogin ? 'Sign up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard = ({ onNavigate }) => {
  const { user } = useAuth();
  const [vedas, setVedas] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vedasData, statsData] = await Promise.all([
          api.getVedas(),
          api.getDashboardStats()
        ]);
        setVedas(vedasData);
        setStats(statsData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl p-6 mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user.username}! 🙏
          </h1>
          <p className="text-lg opacity-90">
            Continue your spiritual journey through the ancient wisdom of Vedas
          </p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Vedas</p>
                  <p className="text-2xl font-bold">{stats.totalVedas}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold">{stats.completedVedas}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold">{stats.inProgressVedas}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Badges</p>
                  <p className="text-2xl font-bold">{stats.badges}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Vedas Grid */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Vedas</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vedas.map((veda) => (
              <div key={veda._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{veda.name}</h3>
                <p className="text-gray-600 mb-4">{veda.description}</p>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span>{veda.progress.progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-red-600 h-2 rounded-full"
                      style={{ width: `${veda.progress.progressPercentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {veda.progress.completedChapters} of {veda.totalChapters} chapters completed
                  </p>
                </div>

                <button
                  onClick={() => onNavigate('study', { vedaId: veda._id })}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 rounded-lg hover:from-orange-600 hover:to-red-700 transition flex items-center justify-center space-x-1"
                >
                  <span>{veda.progress.progressPercentage === 0 ? 'Start' : 'Resume'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Study Page Component
const StudyPage = ({ vedaId, onNavigate }) => {
  const [veda, setVeda] = useState(null);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [activeTab, setActiveTab] = useState('content');
  const [loading, setLoading] = useState(true);
  const [showCongrats, setShowCongrats] = useState(false);

  useEffect(() => {
    const fetchVeda = async () => {
      try {
        const vedaData = await api.getVeda(vedaId);
        setVeda(vedaData);
        
        // Find first incomplete chapter or start from beginning
        const firstIncomplete = vedaData.chapters.findIndex(
          (_, index) => !vedaData.userProgress.completedChapters.includes(index + 1)
        );
        setCurrentChapter(firstIncomplete !== -1 ? firstIncomplete : 0);
      } catch (error) {
        console.error('Error fetching veda:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVeda();
  }, [vedaId]);

  const markChapterComplete = async () => {
    try {
      const chapterNumber = currentChapter + 1;
      await api.updateProgress(vedaId, {
        chapterNumber,
        completed: true
      });

      // Update local state
      setVeda(prev => ({
        ...prev,
        userProgress: {
          ...prev.userProgress,
          completedChapters: [...prev.userProgress.completedChapters, chapterNumber]
        }
      }));

      // Check if this completes the entire Veda
      if (chapterNumber === veda.totalChapters) {
        setShowCongrats(true);
      } else {
        // Move to next chapter
        setCurrentChapter(prev => prev + 1);
      }
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading chapter...</p>
        </div>
      </div>
    );
  }

  if (!veda) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Veda not found</p>
          <button
            onClick={() => onNavigate('dashboard')}
            className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const chapter = veda.chapters[currentChapter];
  const isChapterComplete = veda.userProgress.completedChapters.includes(currentChapter + 1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Congratulations Modal */}
      {showCongrats && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md mx-4 text-center">
            <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Congratulations! 🎉
            </h2>
            <p className="text-gray-600 mb-6">
              You have successfully completed {veda.name}! You've earned the "{veda.name} Master" badge.
            </p>
            <button
              onClick={() => {
                setShowCongrats(false);
                onNavigate('dashboard');
              }}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-red-700"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-800">{veda.name}</h1>
              <p className="text-gray-600">Chapter {currentChapter + 1} of {veda.totalChapters}</p>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-600">Overall Progress</p>
              <p className="text-lg font-semibold text-orange-600">
                {Math.round((veda.userProgress.completedChapters.length / veda.totalChapters) * 100)}%
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-orange-500 to-red-600 h-3 rounded-full transition-all duration-300"
              style={{ 
                width: `${(veda.userProgress.completedChapters.length / veda.totalChapters) * 100}%` 
              }}
            ></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar - Chapter Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="font-semibold mb-4 text-gray-800">Chapters</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {veda.chapters.map((chap, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentChapter(index)}
                    className={`w-full text-left p-3 rounded-lg transition ${
                      currentChapter === index
                        ? 'bg-orange-100 border-2 border-orange-300'
                        : 'hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Ch. {index + 1}</span>
                      {veda.userProgress.completedChapters.includes(index + 1) && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1 truncate">
                      {chap.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200 px-6 pt-6">
                <nav className="flex space-x-8">
                  {[
                    { id: 'content', label: 'Chapter Content', icon: Book },
                    { id: 'insights', label: 'Philosophical Insights', icon: Award },
                    { id: 'applications', label: 'Life Applications', icon: TrendingUp }
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center space-x-2 pb-3 border-b-2 transition ${
                          activeTab === tab.id
                            ? 'border-orange-500 text-orange-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'content' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">
                      {chapter.title}
                    </h2>
                    <div className="prose max-w-none">
                      <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {chapter.content || "Chapter content will be displayed here..."}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'insights' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">
                      Philosophical Insights
                    </h2>
                    {chapter.philosophicalInsights && chapter.philosophicalInsights.length > 0 ? (
                      <div className="space-y-4">
                        {chapter.philosophicalInsights.map((insight, index) => (
                          <div key={index} className="bg-orange-50 border-l-4 border-orange-400 p-4">
                            <p className="text-gray-700">{insight}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600 italic">
                        Philosophical insights for this chapter will be added soon...
                      </p>
                    )}
                  </div>
                )}

                {activeTab === 'applications' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">
                      Life Applications
                    </h2>
                    {chapter.lifeApplications && chapter.lifeApplications.length > 0 ? (
                      <div className="space-y-3">
                        {chapter.lifeApplications.map((application, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="bg-green-100 rounded-full p-1 mt-1">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </div>
                            <p className="text-gray-700">{application}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600 italic">
                        Life applications for this chapter will be added soon...
                      </p>
                    )}
                  </div>
                )}

                {/* Chapter Navigation */}
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setCurrentChapter(prev => Math.max(0, prev - 1))}
                    disabled={currentChapter === 0}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>

                  {!isChapterComplete && (
                    <button
                      onClick={markChapterComplete}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition flex items-center space-x-2"
                    >
                      <CheckCircle className="h-5 w-5" />
                      <span>Mark as Complete</span>
                    </button>
                  )}

                  <button
                    onClick={() => setCurrentChapter(prev => Math.min(veda.chapters.length - 1, prev + 1))}
                    disabled={currentChapter === veda.chapters.length - 1}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Q&A Page Component
const QAPage = () => {
  const [threads, setThreads] = useState([]);
  const [showNewThread, setShowNewThread] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const [newThread, setNewThread] = useState({
    title: '',
    question: '',
    tags: ''
  });

  useEffect(() => {
    fetchThreads();
  }, []);

  const fetchThreads = async () => {
    try {
      const threadsData = await api.getQAThreads({ search: searchQuery });
      setThreads(threadsData);
    } catch (error) {
      console.error('Error fetching Q&A threads:', error);
    } finally {
      setLoading(false);
    }
  };

  const createThread = async (e) => {
    e.preventDefault();
    try {
      await api.createQAThread({
        ...newThread,
        tags: newThread.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      });
      
      setNewThread({ title: '', question: '', tags: '' });
      setShowNewThread(false);
      fetchThreads();
    } catch (error) {
      console.error('Error creating thread:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading discussions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Q&A Forum</h1>
              <p className="text-gray-600">Ask questions and share knowledge with the community</p>
            </div>
            
            <button
              onClick={() => setShowNewThread(true)}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Ask Question</span>
            </button>
          </div>

          {/* Search */}
          <div className="mt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && fetchThreads()}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* New Thread Modal */}
        {showNewThread && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Ask a Question</h2>
                  <button
                    onClick={() => setShowNewThread(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={createThread} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Question Title
                    </label>
                    <input
                      type="text"
                      required
                      value={newThread.title}
                      onChange={(e) => setNewThread(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="What would you like to ask?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Question Details
                    </label>
                    <textarea
                      required
                      value={newThread.question}
                      onChange={(e) => setNewThread(prev => ({ ...prev, question: e.target.value }))}
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Provide more details about your question..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={newThread.tags}
                      onChange={(e) => setNewThread(prev => ({ ...prev, tags: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="e.g. Rigveda, Mantras, Philosophy"
                    />
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setShowNewThread(false)}
                      className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition"
                    >
                      Post Question
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Threads List */}
        <div className="space-y-4">
          {threads.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No questions yet</h3>
              <p className="text-gray-500 mb-6">Be the first to ask a question and start a discussion!</p>
              <button
                onClick={() => setShowNewThread(true)}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition"
              >
                Ask the First Question
              </button>
            </div>
          ) : (
            threads.map((thread) => (
              <div key={thread._id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                {thread.isPinned && (
                  <div className="flex items-center space-x-2 mb-3 text-orange-600">
                    <Award className="h-4 w-4" />
                    <span className="text-sm font-medium">Pinned</span>
                  </div>
                )}

                <h3 className="text-xl font-semibold text-gray-800 mb-2">{thread.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{thread.question}</p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>By {thread.askedBy?.username || 'Anonymous'}</span>
                    <span>•</span>
                    <span>{new Date(thread.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{thread.answers?.length || 0} answers</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {thread.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Profile Page Component
const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileData = await api.getProfile();
        setProfile(profileData);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl p-8 mb-8">
            <div className="flex items-center space-x-6">
              <div className="bg-white/20 rounded-full p-6">
                <User className="h-16 w-16" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{user?.username}</h1>
                <p className="text-lg opacity-90">{user?.email}</p>
                <p className="text-sm opacity-75 capitalize">Member since {new Date(profile?.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Learning Progress */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Learning Progress</h2>
              
              {profile?.progress?.length > 0 ? (
                <div className="space-y-4">
                  {profile.progress.map((prog, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800">{prog.vedaId?.name || 'Unknown Veda'}</h3>
                        <span className="text-sm text-gray-600">{prog.progressPercentage}%</span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className="bg-gradient-to-r from-orange-500 to-red-600 h-2 rounded-full"
                          style={{ width: `${prog.progressPercentage}%` }}
                        ></div>
                      </div>
                      
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{prog.completedChapters.length} chapters completed</span>
                        <span>Last accessed: {new Date(prog.lastAccessed).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No learning progress yet</p>
                  <p className="text-sm text-gray-500">Start studying to see your progress here</p>
                </div>
              )}
            </div>

            {/* Badges & Achievements */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Achievements</h2>
              
              {profile?.badges?.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {profile.badges.map((badge, index) => (
                    <div key={index} className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 text-center">
                      <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                      <p className="font-semibold text-gray-800 text-sm">{badge}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No badges earned yet</p>
                  <p className="text-sm text-gray-500">Complete Vedas to earn achievement badges</p>
                </div>
              )}
            </div>

            {/* Account Settings */}
            <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Account Settings</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={user?.username || ''}
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Account Type
                  </label>
                  <input
                    type="text"
                    value={user?.role === 'admin' ? 'Administrator' : 'Student'}
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 capitalize"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Member Since
                  </label>
                  <input
                    type="text"
                    value={new Date(profile?.createdAt).toLocaleDateString()}
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              </div>

              <div className="mt-6 flex space-x-4">
                <button className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-red-700 transition">
                  Edit Profile
                </button>
                <button className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition">
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Mobile Menu Component
const MobileMenu = ({ isOpen, onClose, currentPage, onNavigate }) => {
  const { user, logout } = useAuth();

  if (!isOpen) return null;

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    ...(user ? [
      { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
      { id: 'qa', label: 'Q&A Forum', icon: MessageSquare },
      { id: 'profile', label: 'Profile', icon: User }
    ] : [])
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      <div className="fixed right-0 top-0 h-full w-64 bg-white shadow-xl">
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-gray-800">Menu</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="space-y-4">
            {menuItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition ${
                    currentPage === item.id 
                      ? 'bg-orange-100 text-orange-600' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {user && (
              <button
                onClick={() => {
                  logout();
                  onClose();
                  onNavigate('home');
                }}
                className="w-full flex items-center space-x-3 p-3 rounded-lg text-red-600 hover:bg-red-50 transition"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, loading } = useAuth();

  const navigate = (page, params = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Redirect logic
  useEffect(() => {
    if (!loading) {
      if (user && currentPage === 'home') {
        setCurrentPage('dashboard');
      } else if (!user && ['dashboard', 'study', 'qa', 'profile'].includes(currentPage)) {
        setCurrentPage('home');
      }
    }
  }, [user, loading, currentPage]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Book className="h-16 w-16 text-orange-500 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600">Loading RaysVeda...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'login':
        return <AuthPage isLogin={true} onNavigate={navigate} />;
      case 'register':
        return <AuthPage isLogin={false} onNavigate={navigate} />;
      case 'dashboard':
        return user ? <Dashboard onNavigate={navigate} /> : <HomePage onNavigate={navigate} />;
      case 'study':
        return user && pageParams.vedaId ? (
          <StudyPage vedaId={pageParams.vedaId} onNavigate={navigate} />
        ) : <Dashboard onNavigate={navigate} />;
      case 'qa':
        return user ? <QAPage /> : <HomePage onNavigate={navigate} />;
      case 'profile':
        return user ? <ProfilePage /> : <HomePage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentPage={currentPage}
        onNavigate={navigate}
        onToggleMenu={() => setMobileMenuOpen(true)}
      />
      
      <main>
        {renderPage()}
      </main>

      <MobileMenu 
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPage={currentPage}
        onNavigate={navigate}
      />

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Book className="h-8 w-8 text-orange-500" />
                <span className="text-2xl font-bold">RaysVeda</span>
              </div>
              <p className="text-gray-400 mb-4">
                Unlock the ancient wisdom of Vedas with modern learning tools. 
                Start your spiritual journey today.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2 text-gray-400">
                <button onClick={() => navigate('home')} className="block hover:text-white transition">
                  Home
                </button>
                {user ? (
                  <>
                    <button onClick={() => navigate('dashboard')} className="block hover:text-white transition">
                      Dashboard
                    </button>
                    <button onClick={() => navigate('qa')} className="block hover:text-white transition">
                      Q&A Forum
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => navigate('login')} className="block hover:text-white transition">
                      Login
                    </button>
                    <button onClick={() => navigate('register')} className="block hover:text-white transition">
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <div className="space-y-2 text-gray-400">
                <a href="#" className="block hover:text-white transition">About Us</a>
                <a href="#" className="block hover:text-white transition">Contact</a>
                <a href="#" className="block hover:text-white transition">Privacy Policy</a>
                <a href="#" className="block hover:text-white transition">Terms of Service</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 mt-8 text-center text-gray-400">
            <p>&copy; 2024 RaysVeda. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Root Component with Auth Provider
const RaysVedaApp = () => {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
};

export default RaysVedaApp;