import { Plus } from 'lucide-react';
import { useStore } from '../../store/useStore';
import SubjectCard from './SubjectCard';

const SubjectList = () => {
  const { subjects, openSubjectModal } = useStore();

  return (
    <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">My Subjects</h2>
        <button
          onClick={() => openSubjectModal()}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium shadow-lg transition-all duration-200 transform hover:scale-105"
        >
          <Plus size={20} />
          Add
        </button>
      </div>

      {subjects.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-white/50 mb-4">
            <svg
              className="w-24 h-24 mx-auto mb-4 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <p className="text-white/70 text-lg mb-6">No subjects yet</p>
          <button
            onClick={() => openSubjectModal()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            <Plus size={20} />
            Add Your First Subject
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SubjectList;
