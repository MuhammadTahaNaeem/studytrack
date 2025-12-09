import { create } from 'zustand';
import { STORAGE_KEYS, DEFAULT_FOCUS_TIME, DEFAULT_BREAK_TIME, TIMER_MODES } from '../constants/config';
import { generateId } from '../utils/helpers';

/**
 * Load data from localStorage with error handling
 */
const loadFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

/**
 * Save data to localStorage with error handling
 */
const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

/**
 * Main Zustand store for StudyTrack
 */
export const useStore = create((set) => ({
  // ==================== AUTHENTICATION ====================
  user: loadFromStorage('studytrack_user', null),
  isAuthenticated: loadFromStorage('studytrack_user', null) !== null,

  login: (email) => {
    // Simple mock authentication - in production, this would validate password and call an API
    const user = { email, name: email.split('@')[0] };
    set({ user, isAuthenticated: true });
    saveToStorage('studytrack_user', user);
  },

  signup: (email, name) => {
    // Simple mock signup - in production, this would hash password and call an API
    const user = { email, name };
    set({ user, isAuthenticated: true });
    saveToStorage('studytrack_user', user);
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
    localStorage.removeItem('studytrack_user');
  },

  // ==================== SUBJECTS ====================
  subjects: loadFromStorage(STORAGE_KEYS.SUBJECTS, []),

  addSubject: (subject) => {
    const newSubject = {
      id: generateId(),
      name: subject.name,
      color: subject.color,
      createdAt: new Date().toISOString()
    };
    
    set((state) => {
      const newSubjects = [...state.subjects, newSubject];
      saveToStorage(STORAGE_KEYS.SUBJECTS, newSubjects);
      return { subjects: newSubjects };
    });
  },

  updateSubject: (id, updates) => {
    set((state) => {
      const newSubjects = state.subjects.map((subject) =>
        subject.id === id ? { ...subject, ...updates } : subject
      );
      saveToStorage(STORAGE_KEYS.SUBJECTS, newSubjects);
      return { subjects: newSubjects };
    });
  },

  deleteSubject: (id) => {
    set((state) => {
      const newSubjects = state.subjects.filter((subject) => subject.id !== id);
      saveToStorage(STORAGE_KEYS.SUBJECTS, newSubjects);
      return { subjects: newSubjects };
    });
  },

  // ==================== STUDY LOGS ====================
  studyLogs: loadFromStorage(STORAGE_KEYS.STUDY_LOGS, []),

  addStudyLog: (log) => {
    const newLog = {
      id: generateId(),
      subjectId: log.subjectId,
      duration: log.duration, // in minutes
      startTime: log.startTime,
      endTime: log.endTime || new Date().toISOString(),
      mode: log.mode || TIMER_MODES.FOCUS
    };

    set((state) => {
      const newLogs = [...state.studyLogs, newLog];
      saveToStorage(STORAGE_KEYS.STUDY_LOGS, newLogs);
      return { studyLogs: newLogs };
    });
  },

  deleteStudyLog: (id) => {
    set((state) => {
      const newLogs = state.studyLogs.filter((log) => log.id !== id);
      saveToStorage(STORAGE_KEYS.STUDY_LOGS, newLogs);
      return { studyLogs: newLogs };
    });
  },

  clearAllLogs: () => {
    set({ studyLogs: [] });
    saveToStorage(STORAGE_KEYS.STUDY_LOGS, []);
  },

  // ==================== TIMER STATE ====================
  timerMode: TIMER_MODES.FOCUS,
  isTimerRunning: false,
  selectedSubjectId: null,

  setTimerMode: (mode) => set({ timerMode: mode }),
  
  setIsTimerRunning: (isRunning) => set({ isTimerRunning: isRunning }),
  
  setSelectedSubjectId: (subjectId) => set({ selectedSubjectId: subjectId }),

  // ==================== SETTINGS ====================
  settings: loadFromStorage(STORAGE_KEYS.SETTINGS, {
    focusTime: DEFAULT_FOCUS_TIME,
    breakTime: DEFAULT_BREAK_TIME,
    autoStartBreaks: false,
    autoStartPomodoros: false,
    notificationsEnabled: true,
    soundEnabled: true
  }),

  updateSettings: (newSettings) => {
    set((state) => {
      const updatedSettings = { ...state.settings, ...newSettings };
      saveToStorage(STORAGE_KEYS.SETTINGS, updatedSettings);
      return { settings: updatedSettings };
    });
  },

  // ==================== UI STATE ====================
  showSubjectModal: false,
  editingSubject: null,

  setShowSubjectModal: (show) => set({ showSubjectModal: show }),
  
  setEditingSubject: (subject) => set({ editingSubject: subject }),

  openSubjectModal: (subject = null) => {
    set({ showSubjectModal: true, editingSubject: subject });
  },

  closeSubjectModal: () => {
    set({ showSubjectModal: false, editingSubject: null });
  }
}));
