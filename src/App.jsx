import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('pomodoro'); // 'pomodoro' or 'break'

  useEffect(() => {
    let interval = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      clearInterval(interval);
      alert("Waktu habis! Waktunya ganti sesi ya.");
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    if (newMode === 'pomodoro') {
      setTimeLeft(25 * 60);
    } else {
      setTimeLeft(5 * 60);
    }
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    if (mode === 'pomodoro') {
      setTimeLeft(25 * 60);
    } else {
      setTimeLeft(5 * 60);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="container">
      <div className="glass-panel">
        <h1>Pomodoro Timer</h1>
        <p className="subtitle">Latih Fokus mu!</p>

        <div className="mode-selectors">
          <button
            className={`mode-btn ${mode === 'pomodoro' ? 'active' : ''}`}
            onClick={() => switchMode('pomodoro')}
          >
            Fokus (25m)
          </button>
          <button
            className={`mode-btn ${mode === 'break' ? 'active' : ''}`}
            onClick={() => switchMode('break')}
          >
            Istirahat (5m)
          </button>
        </div>

        <div className="timer-display">
          {formatTime(timeLeft)}
        </div>

        <div className="controls">
          <button className={`control-btn ${isActive ? 'pause' : 'start'}`} onClick={toggleTimer}>
            {isActive ? 'Pause' : 'Start'}
          </button>
          <button className="control-btn reset" onClick={resetTimer}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
