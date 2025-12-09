import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, BarChart3, Users, Clock, Target, ChevronLeft, ChevronRight, Book, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Home = () => {
  const navigate = useNavigate();
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const features = [
    {
      icon: Clock,
      title: 'Pomodoro Timer',
      description: 'Stay focused with scientifically-proven work intervals and break times.',
    },
    {
      icon: Target,
      title: 'Subject Tracking',
      description: 'Organize your study sessions by subject and monitor your progress.',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Visualize your study patterns and identify areas for improvement.',
    },
    {
      icon: Zap,
      title: 'Performance Metrics',
      description: 'Track daily study hours, sessions completed, and consistency.',
    },
    {
      icon: Users,
      title: 'Study Goals',
      description: 'Set and achieve your study goals with our tracking system.',
    },
    {
      icon: Clock,
      title: 'Custom Timer',
      description: 'Set your own study duration for flexible learning sessions.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-slate-600 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000" />
      </div>

      {/* Simple Navigation */}
      <nav className="sticky top-4 z-30 px-4">
        <div className="w-full max-w-6xl mx-auto backdrop-blur-xl bg-white/10 border border-white/15 rounded-full shadow-2xl shadow-blue-900/30 px-6 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 text-white w-full md:w-auto justify-between">
            <div className="flex items-center gap-2">
              <Book size={24} className="text-blue-400" />
              <div className="text-2xl font-bold">StudyTrack</div>
            </div>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="Toggle navigation"
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 text-white/80 text-base">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="/about" className="hover:text-white transition">About</a>
            <a href="/contact" className="hover:text-white transition">Contact</a>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-in Nav */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${mobileNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileNavOpen(false)}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div
          className={`absolute top-0 right-0 h-full w-64 bg-slate-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl transition-transform duration-300 ${
            mobileNavOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 text-white">
            <div className="flex items-center gap-2">
              <Book size={20} className="text-blue-400" />
              <span className="font-semibold">StudyTrack</span>
            </div>
            <button
              type="button"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="Close navigation"
              onClick={() => setMobileNavOpen(false)}
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex flex-col gap-2 px-5 py-4 text-white/80 text-base">
            <a href="#features" className="py-2 px-2 rounded-lg hover:bg-white/10 transition" onClick={() => setMobileNavOpen(false)}>Features</a>
            <a href="/about" className="py-2 px-2 rounded-lg hover:bg-white/10 transition" onClick={() => setMobileNavOpen(false)}>About</a>
            <a href="/contact" className="py-2 px-2 rounded-lg hover:bg-white/10 transition" onClick={() => setMobileNavOpen(false)}>Contact</a>
            <button
              onClick={() => { setMobileNavOpen(false); navigate('/dashboard'); }}
              className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition text-left"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="flex-1 container mx-auto px-4 py-20 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Master Your Study Game
              </h1>
              <p className="text-xl text-white/70">
                StudyTrack combines the power of the Pomodoro technique with intelligent analytics to help you study smarter, not harder.
              </p>
            </div>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => navigate('/dashboard')}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center gap-2"
              >
                Start Learning Now
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                className="border border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all"
              >
                Learn More
              </button>
            </div>

            <div className="flex gap-8 text-white/80">
              <div>
                <div className="text-3xl font-bold text-blue-400">100%</div>
                <p>Free to Use</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-300">10K+</div>
                <p>Active Users</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-400">4.9★</div>
                <p>User Rating</p>
              </div>
            </div>
          </div>

          {/* Right Visual - Feature Slider */}
          <div className="relative hidden lg:block">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 space-y-6">
              {/* Current Feature Display */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = features[currentFeatureIndex].icon;
                    return <Icon size={32} className="text-blue-400" />;
                  })()}
                  <h3 className="text-2xl font-bold text-white">{features[currentFeatureIndex].title}</h3>
                </div>
                <p className="text-white/70 text-lg leading-relaxed">{features[currentFeatureIndex].description}</p>
              </div>

              {/* Slider Progress */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm text-white/50">
                  <span>Feature {currentFeatureIndex + 1}</span>
                  <span>{features.length}</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300"
                    style={{ width: `${((currentFeatureIndex + 1) / features.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setCurrentFeatureIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1))}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                  title="Previous feature"
                >
                  <ChevronLeft size={24} />
                </button>
                <div className="flex-1 flex gap-2 items-center justify-center">
                  {features.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentFeatureIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentFeatureIndex ? 'bg-blue-500 w-6' : 'bg-white/30 hover:bg-white/50'
                      }`}
                      title={`Go to feature ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setCurrentFeatureIndex((prev) => (prev === features.length - 1 ? 0 : prev + 1))}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                  title="Next feature"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-xl text-white/70">Everything you need to become a study master</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-blue-500/50 hover:bg-white/10 transition-all group"
              >
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="backdrop-blur-xl bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your Study Routine?</h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already using StudyTrack to achieve their academic goals.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-10 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
          >
            Get Started for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="backdrop-blur-xl bg-white/5 border-t border-white/10 mt-auto">
        <div className="container mx-auto px-4 py-8 text-center text-white/60">
          <p>© 2025 StudyTrack. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
