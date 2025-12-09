import { format, isToday, isYesterday, startOfDay, subDays, differenceInDays } from 'date-fns';

/**
 * Format time in MM:SS format
 * @param {number} seconds - Total seconds
 * @returns {string} Formatted time string
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

/**
 * Format duration in hours and minutes
 * @param {number} minutes - Total minutes
 * @returns {string} Formatted duration string
 */
export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins}m`;
  }
  if (mins === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${mins}m`;
};

/**
 * Format date for display
 * @param {Date|string|number} date - Date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  const dateObj = new Date(date);
  
  if (isToday(dateObj)) {
    return 'Today';
  }
  if (isYesterday(dateObj)) {
    return 'Yesterday';
  }
  return format(dateObj, 'MMM d, yyyy');
};

/**
 * Get study logs grouped by date
 * @param {Array} logs - Array of study log objects
 * @returns {Object} Logs grouped by date key
 */
export const groupLogsByDate = (logs) => {
  return logs.reduce((acc, log) => {
    const dateKey = format(startOfDay(new Date(log.endTime)), 'yyyy-MM-dd');
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(log);
    return acc;
  }, {});
};

/**
 * Calculate total minutes for a set of logs
 * @param {Array} logs - Array of study log objects
 * @returns {number} Total minutes
 */
export const calculateTotalMinutes = (logs) => {
  return logs.reduce((total, log) => total + log.duration, 0);
};

/**
 * Get last N days of data
 * @param {Array} logs - Array of study log objects
 * @param {number} days - Number of days to look back
 * @returns {Array} Array of {date, minutes} objects
 */
export const getLastNDaysData = (logs, days = 7) => {
  const today = startOfDay(new Date());
  const daysArray = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(today, i);
    const dateKey = format(date, 'yyyy-MM-dd');
    
    const dayLogs = logs.filter(log => {
      const logDate = format(startOfDay(new Date(log.endTime)), 'yyyy-MM-dd');
      return logDate === dateKey;
    });
    
    daysArray.push({
      date: format(date, 'MMM d'),
      fullDate: dateKey,
      minutes: calculateTotalMinutes(dayLogs)
    });
  }
  
  return daysArray;
};

/**
 * Calculate study streak (consecutive days with at least one study session)
 * @param {Array} logs - Array of study log objects
 * @returns {number} Current streak count
 */
export const calculateStreak = (logs) => {
  if (!logs || logs.length === 0) return 0;
  
  const sortedLogs = [...logs].sort((a, b) => new Date(b.endTime) - new Date(a.endTime));
  const today = startOfDay(new Date());
  const mostRecentLog = startOfDay(new Date(sortedLogs[0].endTime));
  
  // Check if the most recent log is today or yesterday
  const daysSinceLastLog = differenceInDays(today, mostRecentLog);
  if (daysSinceLastLog > 1) return 0;
  
  let streak = 0;
  let currentDate = today;
  
  // Group logs by date
  const logsByDate = groupLogsByDate(logs);
  
  // Count consecutive days backwards from today
  while (true) {
    const dateKey = format(currentDate, 'yyyy-MM-dd');
    if (logsByDate[dateKey] && logsByDate[dateKey].length > 0) {
      streak++;
      currentDate = subDays(currentDate, 1);
    } else {
      break;
    }
  }
  
  return streak;
};

/**
 * Get subject statistics from logs
 * @param {Array} logs - Array of study log objects
 * @param {Array} subjects - Array of subject objects
 * @returns {Array} Array of {name, minutes, color, percentage} objects
 */
export const getSubjectStats = (logs, subjects) => {
  const totalMinutes = calculateTotalMinutes(logs);
  
  const stats = subjects.map(subject => {
    const subjectLogs = logs.filter(log => log.subjectId === subject.id);
    const minutes = calculateTotalMinutes(subjectLogs);
    
    return {
      name: subject.name,
      minutes,
      color: subject.color,
      percentage: totalMinutes > 0 ? Math.round((minutes / totalMinutes) * 100) : 0
    };
  });
  
  // Sort by minutes descending
  return stats.sort((a, b) => b.minutes - a.minutes);
};

/**
 * Generate a unique ID
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
