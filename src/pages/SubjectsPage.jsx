import SubjectList from '../components/Subjects/SubjectList';
import Layout from '../components/Layout/Layout';

const SubjectsPage = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Subjects</h1>
          <p className="text-white/60">Manage your study subjects and track your progress</p>
        </div>
        <SubjectList />
      </div>
    </Layout>
  );
};

export default SubjectsPage;
