import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useStore } from '../../store/useStore';
import { getSubjectStats } from '../../utils/helpers';
import { getColorByValue } from '../../constants/colors';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const hours = Math.floor(payload[0].value / 60);
    const minutes = payload[0].value % 60;
    
    return (
      <div className="backdrop-blur-xl bg-slate-900/90 border border-white/20 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-white font-semibold">{payload[0].name}</p>
        <p className="text-white/80 text-sm">
          {hours > 0 && `${hours}h `}{minutes}m
        </p>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center mt-6">
      {payload.map((entry, index) => (
        <div key={`legend-${index}`} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-white/80 text-sm">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

const SubjectPieChart = () => {
  const { subjects, studyLogs } = useStore();

  // Get subject statistics
  const stats = getSubjectStats(studyLogs, subjects);

  // Filter out subjects with 0 minutes
  const chartData = stats.filter(stat => stat.minutes > 0).map(stat => ({
    name: stat.name,
    value: stat.minutes,
    color: getColorByValue(stat.color).hex
  }));

  if (chartData.length === 0) {
    return (
      <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
        <h2 className="text-xl font-bold text-white mb-6">Study Distribution</h2>
        <div className="flex items-center justify-center h-64 text-white/50">
          No study data yet. Start a session to see your progress!
        </div>
      </div>
    );
  }

  return (
    <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
      <h2 className="text-xl font-bold text-white mb-6">Study Distribution</h2>
      
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={90}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SubjectPieChart;
