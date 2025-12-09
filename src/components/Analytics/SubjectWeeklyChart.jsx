import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '../../store/useStore';
import { getLastNDaysData } from '../../utils/helpers';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const hours = Math.floor(payload[0].value / 60);
    const minutes = payload[0].value % 60;
    
    return (
      <div className="backdrop-blur-xl bg-slate-900/90 border border-white/20 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-white font-semibold mb-1">{payload[0].payload.date}</p>
        <p className="text-blue-400 text-sm font-medium">
          {hours > 0 && `${hours}h `}{minutes}m
        </p>
      </div>
    );
  }
  return null;
};

const SubjectWeeklyChart = () => {
  const { studyLogs, subjects } = useStore();
  const [selectedSubjectId, setSelectedSubjectId] = useState('');

  // Filter logs by selected subject
  const filteredLogs = selectedSubjectId 
    ? studyLogs.filter(log => log.subjectId === selectedSubjectId)
    : studyLogs;

  // Get last 7 days of data
  const weekData = getLastNDaysData(filteredLogs, 7);

  const selectedSubject = subjects.find(s => s.id === selectedSubjectId);
  const hasData = weekData.some(day => day.minutes > 0);

  return (
    <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-white">Subject Weekly Activity</h2>
        
        {/* Subject Selector */}
        <select
          value={selectedSubjectId}
          onChange={(e) => setSelectedSubjectId(e.target.value)}
          className="bg-white/10 border border-white/20 text-white rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition"
        >
          <option value="" className="bg-slate-900">All Subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id} className="bg-slate-900">
              {subject.name}
            </option>
          ))}
        </select>
      </div>

      {!hasData ? (
        <div className="flex items-center justify-center h-64 text-white/50">
          {selectedSubjectId 
            ? `No study sessions for ${selectedSubject?.name || 'this subject'} this week.`
            : 'No study sessions this week. Let\'s start today!'
          }
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weekData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="date" 
              stroke="rgba(255,255,255,0.5)"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.5)"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => {
                const hours = Math.floor(value / 60);
                return hours > 0 ? `${hours}h` : `${value}m`;
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="minutes" 
              fill={selectedSubject?.color || '#3b82f6'} 
              radius={[8, 8, 0, 0]}
              maxBarSize={60}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default SubjectWeeklyChart;
