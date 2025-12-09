import KPICards from './KPICards';
import SubjectPieChart from '../Analytics/SubjectPieChart';
import WeeklyBarChart from '../Analytics/WeeklyBarChart';
import SubjectList from '../Subjects/SubjectList';
import Timer from '../Timer/Timer';
import SubjectSelector from '../Subjects/SubjectSelector';

const Dashboard = () => {
  return (
    <div className="space-y-6 md:space-y-8">
      {/* KPI Cards */}
      <KPICards />

      {/* Timer Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Timer />
        </div>
        <div>
          <SubjectSelector />
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SubjectPieChart />
        <WeeklyBarChart />
      </div>

      {/* Subjects Management */}
      <SubjectList />
    </div>
  );
};

export default Dashboard;
