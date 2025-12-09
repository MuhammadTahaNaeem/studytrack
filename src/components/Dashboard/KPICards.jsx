import { Clock, Flame, BookOpen, TrendingUp } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { calculateTotalMinutes, calculateStreak, formatDuration } from '../../utils/helpers';
import { isToday } from 'date-fns';

const KPICards = () => {
  const { studyLogs } = useStore();

  // Calculate today's study time
  const todayLogs = studyLogs.filter(log => isToday(new Date(log.endTime)));
  const todayMinutes = calculateTotalMinutes(todayLogs);

  // Calculate total study time (all time)
  const totalMinutes = calculateTotalMinutes(studyLogs);

  // Calculate current streak
  const streak = calculateStreak(studyLogs);

  // Calculate total sessions
  const totalSessions = studyLogs.length;

  const kpis = [
    {
      title: 'Today',
      value: formatDuration(todayMinutes),
      icon: Clock,
      color: 'indigo',
      bgGradient: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Current Streak',
      value: `${streak} ${streak === 1 ? 'day' : 'days'}`,
      icon: Flame,
      color: 'orange',
      bgGradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Total Time',
      value: formatDuration(totalMinutes),
      icon: BookOpen,
      color: 'teal',
      bgGradient: 'from-teal-500 to-cyan-500'
    },
    {
      title: 'Sessions',
      value: totalSessions,
      icon: TrendingUp,
      color: 'green',
      bgGradient: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        
        return (
          <div
            key={index}
            className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-lg border border-white/20 p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${kpi.bgGradient} shadow-lg`}>
                <Icon size={24} className="text-white" />
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-white/70 text-sm font-medium">{kpi.title}</p>
              <p className="text-2xl md:text-3xl font-bold text-white">
                {kpi.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KPICards;
