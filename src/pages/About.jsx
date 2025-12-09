import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Users, Lightbulb, Award } from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-slate-600 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000" />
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
          <div className="text-2xl font-bold text-white">About Us</div>
          <div />
        </div>
      </nav>

      {/* Header */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-4">About StudyTrack</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">Empowering students to study smarter and achieve their academic goals</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                StudyTrack was born from a simple belief: every student deserves access to tools that help them study effectively. We combine proven productivity techniques like the Pomodoro method with modern analytics to create an intuitive platform that adapts to your learning style.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <Target className="text-indigo-400 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-white mb-1">Student-Focused</h3>
                  <p className="text-white/60">Built by students, for students who want to excel</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Lightbulb className="text-yellow-400 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-white mb-1">Science-Based</h3>
                  <p className="text-white/60">Rooted in educational psychology and productivity research</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Award className="text-purple-400 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-white mb-1">Results-Driven</h3>
                  <p className="text-white/60">Focused on helping you achieve your academic goals</p>
                </div>
              </div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Why StudyTrack?</h3>
            <ul className="space-y-3">
              {['Free forever', 'No ads', 'No tracking', 'Works offline', 'Simple and clean UI', 'Backed by science'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
            <Users size={32} className="text-indigo-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Community First</h3>
            <p className="text-white/60">We believe in supporting every student's journey to academic success.</p>
          </div>
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
            <Lightbulb size={32} className="text-yellow-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Innovation</h3>
            <p className="text-white/60">Continuously improving based on user feedback and research insights.</p>
          </div>
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
            <Award size={32} className="text-purple-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Excellence</h3>
            <p className="text-white/60">Committed to delivering the best possible user experience.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="backdrop-blur-xl bg-gradient-to-r from-indigo-500/20 to-purple-600/20 border border-indigo-500/30 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join Our Community</h2>
          <p className="text-white/70 mb-8">Start your journey to academic excellence today</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-10 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
          >
            Get Started Now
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

export default About;
