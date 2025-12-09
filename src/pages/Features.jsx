import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Target, BarChart3, Zap, Users } from 'lucide-react';

const Features = () => {
  const navigate = useNavigate();

  const detailedFeatures = [
    {
      icon: Clock,
      title: 'Advanced Pomodoro Timer',
      description: 'Industry-standard 25-minute focus sessions with automatic break tracking. Drift-corrected timer ensures accuracy, perfect for maintaining deep work consistency.',
      features: ['25/5 work-break cycle', 'Drift correction', 'Session logging', 'Custom intervals'],
    },
    {
      icon: Target,
      title: 'Subject Management',
      description: 'Organize your studies by subject with color-coded categories. Track time spent on each subject and monitor your academic progress.',
      features: ['Color-coded subjects', 'Time tracking', 'Progress monitoring', 'Flexible categories'],
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive visualizations of your study patterns. Pie charts show subject distribution, bar charts display weekly trends.',
      features: ['Weekly reports', 'Subject breakdown', 'Trend analysis', 'Performance metrics'],
    },
    {
      icon: Zap,
      title: 'Performance Metrics',
      description: 'Real-time KPI cards showing total study hours, sessions completed, and daily consistency. Track your progress at a glance.',
      features: ['Total study hours', 'Sessions completed', 'Daily average', 'Consistency streaks'],
    },
    {
      icon: Users,
      title: 'Study Persistence',
      description: 'Your study data persists across sessions using local storage. Never lose your progress, access your data anytime.',
      features: ['Cloud-like storage', 'Automatic saving', 'Data backup', 'Cross-device sync'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      {/* Navigation */}
      <nav className="backdrop-blur-xl bg-white/5 border-b border-white/10 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white/70 hover:text-white transition"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <div className="text-2xl font-bold text-white">Features</div>
          <div />
        </div>
      </nav>

      {/* Header */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Packed with Features</h1>
          <p className="text-xl text-white/70">Everything you need to optimize your study routine</p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {detailedFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-blue-500/50 hover:bg-white/10 transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                    <Icon size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                  </div>
                </div>

                <p className="text-white/70 mb-6">{feature.description}</p>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-white/80">Key capabilities:</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {feature.features.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/60">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="backdrop-blur-xl bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Experience All These Features?</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-10 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
          >
            Launch the App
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

export default Features;
