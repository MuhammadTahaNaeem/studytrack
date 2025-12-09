import SubjectPieChart from '../components/Analytics/SubjectPieChart';
import WeeklyBarChart from '../components/Analytics/WeeklyBarChart';
import SubjectWeeklyChart from '../components/Analytics/SubjectWeeklyChart';
import Layout from '../components/Layout/Layout';

const AnalyticsPage = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
          <p className="text-white/60">Track your study patterns and progress</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SubjectPieChart />
          <WeeklyBarChart />
        </div>
        
        {/* Subject-specific Weekly Activity */}
        <SubjectWeeklyChart />
      </div>
    </Layout>
  );
};

export default AnalyticsPage;
