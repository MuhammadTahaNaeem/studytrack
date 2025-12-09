import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { formatTime } from '../../utils/helpers';
import { TIMER_MODES } from '../../constants/config';

/**
 * Pomodoro Timer Component with drift correction
 * Uses delta time calculation to ensure accurate countdown even with browser throttling
 */
const Timer = () => {
  const {
    settings,
    timerMode,
    isTimerRunning,
    selectedSubjectId,
    subjects,
    setIsTimerRunning,
    setTimerMode,
    addStudyLog
  } = useStore();

  // Calculate initial time based on mode
  const getInitialTime = useCallback(() => {
    switch (timerMode) {
      case TIMER_MODES.FOCUS:
        return settings.focusTime * 60;
      case TIMER_MODES.BREAK:
        return settings.breakTime * 60;
      default:
        return settings.focusTime * 60;
    }
  }, [timerMode, settings]);

  const [timeLeft, setTimeLeft] = useState(getInitialTime());
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(25);
  const [customSeconds, setCustomSeconds] = useState(0);
  
  // Refs for drift correction
  const startTimeRef = useRef(null);
  const sessionStartTimeRef = useRef(null);
  const totalDurationRef = useRef(0);
  const animationFrameRef = useRef(null);
  const updateTimerRef = useRef(null);

  // Get current subject
  const currentSubject = subjects.find(s => s.id === selectedSubjectId);

  /**
   * Play notification sound - beep tone
   */
  const playNotificationSound = useCallback(() => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Play three beeps
      const playBeep = (startTime, frequency, duration) => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        osc.frequency.value = frequency;
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.3, startTime);
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      };
      
      const now = audioContext.currentTime;
      playBeep(now, 800, 0.2);      // First beep at 800Hz
      playBeep(now + 0.25, 1000, 0.2); // Second beep at 1000Hz
      playBeep(now + 0.5, 1200, 0.3);  // Third beep at 1200Hz
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }, []);

  /**
   * Show browser notification
   */
  const showNotification = useCallback(() => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('StudyTrack', {
        body: timerMode === TIMER_MODES.FOCUS 
          ? 'Focus session complete! Time for a break.'
          : 'Break complete! Ready for another session?',
        icon: '/favicon.ico'
      });
    }
  }, [timerMode]);

  /**
   * Handle timer completion
   */
  const handleTimerComplete = useCallback(() => {
    setIsTimerRunning(false);
    
    // Log the study session if in focus mode
    if (timerMode === TIMER_MODES.FOCUS && selectedSubjectId && sessionStartTimeRef.current) {
      const sessionDuration = settings.focusTime; // in minutes
      
      addStudyLog({
        subjectId: selectedSubjectId,
        duration: sessionDuration,
        startTime: sessionStartTimeRef.current,
        endTime: new Date().toISOString(),
        mode: TIMER_MODES.FOCUS
      });
    }

    // Play notification sound (if enabled)
    if (settings.soundEnabled) {
      playNotificationSound();
    }

    // Show browser notification (if enabled and permitted)
    if (settings.notificationsEnabled) {
      showNotification();
    }

    // Auto-switch to break or focus
    if (timerMode === TIMER_MODES.FOCUS && settings.autoStartBreaks) {
      setTimerMode(TIMER_MODES.BREAK);
    } else if (timerMode === TIMER_MODES.BREAK && settings.autoStartPomodoros) {
      setTimerMode(TIMER_MODES.FOCUS);
    }
  }, [timerMode, selectedSubjectId, settings, addStudyLog, setIsTimerRunning, setTimerMode, playNotificationSound, showNotification]);

  /**
   * Update timer with drift correction
   * Uses requestAnimationFrame for smooth updates and delta time calculation
   */
  useEffect(() => {
    updateTimerRef.current = () => {
      if (!startTimeRef.current) return;

      const now = Date.now();
      const elapsed = Math.floor((now - startTimeRef.current) / 1000);
      const newTimeLeft = Math.max(0, totalDurationRef.current - elapsed);

      setTimeLeft(newTimeLeft);

      // Check if timer has completed
      if (newTimeLeft === 0) {
        handleTimerComplete();
      } else if (isTimerRunning) {
        animationFrameRef.current = requestAnimationFrame(updateTimerRef.current);
      }
    };
  }, [isTimerRunning, handleTimerComplete]);

  /**
   * Request notification permission
   */
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  /**
   * Start timer
   */
  const handleStart = () => {
    if (!selectedSubjectId && timerMode === TIMER_MODES.FOCUS) {
      alert('Please select a subject first!');
      return;
    }

    startTimeRef.current = Date.now();
    totalDurationRef.current = timeLeft;
    
    if (timerMode === TIMER_MODES.FOCUS && !sessionStartTimeRef.current) {
      sessionStartTimeRef.current = new Date().toISOString();
    }
    
    setIsTimerRunning(true);
  };

  /**
   * Pause timer
   */
  const handlePause = () => {
    setIsTimerRunning(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  };

  /**
   * Reset timer
   */
  const handleReset = () => {
    setIsTimerRunning(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    startTimeRef.current = null;
    sessionStartTimeRef.current = null;
    totalDurationRef.current = 0;
    setTimeLeft(getInitialTime());
  };

  /**
   * Effect to handle timer mode changes
   */
  useEffect(() => {
    setIsTimerRunning(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    startTimeRef.current = null;
    sessionStartTimeRef.current = null;
    totalDurationRef.current = 0;
    setTimeLeft(getInitialTime());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerMode, settings]);

  /**
   * Effect to start/stop animation frame loop
   */
  useEffect(() => {
    if (isTimerRunning && updateTimerRef.current) {
      animationFrameRef.current = requestAnimationFrame(updateTimerRef.current);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isTimerRunning]);

  // Calculate progress percentage
  const progressPercentage = (timeLeft / getInitialTime()) * 100;

  return (
    <div className="relative">
      {/* Timer Card */}
      <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12">
        {/* Mode Selector */}
        <div className="flex gap-2 mb-8 justify-center flex-wrap">
          <button
            onClick={() => setTimerMode(TIMER_MODES.FOCUS)}
            className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
              timerMode === TIMER_MODES.FOCUS
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Focus
          </button>
          <button
            onClick={() => setTimerMode(TIMER_MODES.BREAK)}
            className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
              timerMode === TIMER_MODES.BREAK
                ? 'bg-teal-500 text-white shadow-lg'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Break
          </button>
          <button
            onClick={() => setShowCustomInput(!showCustomInput)}
            className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
              showCustomInput
                ? 'bg-purple-500 text-white shadow-lg'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Settings size={18} />
            Custom
          </button>
        </div>

        {/* Custom Timer Input */}
        {showCustomInput && (
          <div className="bg-white/5 border border-white/20 rounded-2xl p-6 mb-8 space-y-4">
            <h4 className="text-white font-semibold text-center mb-4">Set Custom Timer</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium">Minutes</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCustomMinutes(Math.max(0, customMinutes - 1))}
                    className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded transition"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(Math.max(0, parseInt(e.target.value) || 0))}
                    className="flex-1 bg-white/10 border border-white/20 text-white text-center rounded-lg py-2 font-bold"
                    min="0"
                    max="120"
                  />
                  <button
                    onClick={() => setCustomMinutes(Math.min(120, customMinutes + 1))}
                    className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded transition"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium">Seconds</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCustomSeconds(Math.max(0, customSeconds - 5))}
                    className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded transition"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={customSeconds}
                    onChange={(e) => setCustomSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                    className="flex-1 bg-white/10 border border-white/20 text-white text-center rounded-lg py-2 font-bold"
                    min="0"
                    max="59"
                    step="5"
                  />
                  <button
                    onClick={() => setCustomSeconds(Math.min(59, customSeconds + 5))}
                    className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded transition"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                const totalSeconds = customMinutes * 60 + customSeconds;
                if (totalSeconds > 0) {
                  setTimeLeft(totalSeconds);
                  setShowCustomInput(false);
                }
              }}
              className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-semibold transition"
            >
              Apply Custom Time
            </button>
          </div>
        )}

        {/* Current Subject Display */}
        {timerMode === TIMER_MODES.FOCUS && currentSubject && (
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur">
              <div 
                className={`w-3 h-3 rounded-full bg-${currentSubject.color}-500`}
                style={{ backgroundColor: currentSubject.color }}
              />
              <span className="text-white/90 font-medium">{currentSubject.name}</span>
            </div>
          </div>
        )}

        {/* Circular Progress */}
        <div className="relative w-64 h-64 mx-auto mb-8">
          {/* Background Circle */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="8"
            />
            {/* Progress Circle */}
            <circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke={timerMode === TIMER_MODES.FOCUS ? '#6366f1' : '#14b8a6'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 120}`}
              strokeDashoffset={`${2 * Math.PI * 120 * (1 - progressPercentage / 100)}`}
              className="transition-all duration-300"
            />
          </svg>

          {/* Time Display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-7xl font-bold text-white font-mono">
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-4 justify-center">
          {!isTimerRunning ? (
            <button
              onClick={handleStart}
              className="flex items-center gap-2 px-8 py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-semibold shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <Play size={24} />
              Start
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex items-center gap-2 px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-white rounded-2xl font-semibold shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <Pause size={24} />
              Pause
            </button>
          )}
          
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold shadow-lg transition-all duration-300 backdrop-blur"
          >
            <RotateCcw size={24} />
            Reset
          </button>
        </div>
      </div>

    </div>
  );
};

export default Timer;
