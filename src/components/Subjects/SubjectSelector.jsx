import { useStore } from '../../store/useStore';
import { getColorByValue } from '../../constants/colors';

const SubjectSelector = () => {
  const { subjects, selectedSubjectId, setSelectedSubjectId } = useStore();

  if (subjects.length === 0) {
    return (
      <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-lg border border-white/20 p-6">
        <p className="text-white/70 text-center">
          Add subjects to start tracking your study sessions
        </p>
      </div>
    );
  }

  return (
    <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-lg border border-white/20 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Select Subject</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {subjects.map((subject) => {
          const colorObj = getColorByValue(subject.color);
          const isSelected = selectedSubjectId === subject.id;

          return (
            <button
              key={subject.id}
              onClick={() => setSelectedSubjectId(subject.id)}
              className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-200 ${
                isSelected
                  ? 'bg-white/20 ring-2 ring-white shadow-lg scale-105'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full ${colorObj.class} shadow-md`}
                style={{ backgroundColor: colorObj.hex }}
              />
              <span className="text-white font-medium">{subject.name}</span>
              {isSelected && (
                <svg
                  className="w-5 h-5 text-white ml-auto"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SubjectSelector;
