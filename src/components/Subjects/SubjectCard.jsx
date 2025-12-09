import { X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { getColorByValue } from '../../constants/colors';

const SubjectCard = ({ subject }) => {
  const { deleteSubject, openSubjectModal, studyLogs } = useStore();

  // Calculate total time spent on this subject
  const totalMinutes = studyLogs
    .filter(log => log.subjectId === subject.id)
    .reduce((sum, log) => sum + log.duration, 0);

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const handleEdit = () => {
    openSubjectModal(subject);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${subject.name}"?`)) {
      deleteSubject(subject.id);
    }
  };

  const colorObj = getColorByValue(subject.color);

  return (
    <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-lg border border-white/20 p-6 hover:bg-white/15 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div 
            className={`w-4 h-4 rounded-full ${colorObj.class} shadow-lg`}
            style={{ backgroundColor: colorObj.hex }}
          />
          <h3 className="text-lg font-semibold text-white">{subject.name}</h3>
        </div>
        
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded-lg"
        >
          <X size={18} className="text-red-400" />
        </button>
      </div>

      <div className="text-white/70 text-sm mb-3">
        {hours > 0 && `${hours}h `}
        {minutes}m studied
      </div>

      <button
        onClick={handleEdit}
        className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-xl transition-all duration-200"
      >
        Edit
      </button>
    </div>
  );
};

export default SubjectCard;
