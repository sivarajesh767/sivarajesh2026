import React, { useState, useEffect } from "react";

const CountdownTimer = () => {
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (isActive && !isPaused) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 0) {
            clearInterval(interval);
            return 0;
          }
          return prev - 10;
        });
      }, 10);
    }
    return () => clearInterval(interval);
  }, [isActive, isPaused]);

  const startTimer = (seconds) => {
    const endTime = Date.now() + seconds * 1000;
    localStorage.setItem("endTime", endTime);
    setTimeRemaining(seconds * 1000);
    setIsActive(true);
    setIsPaused(false);
  };

  return (
    <div>
      <h3>Countdown Timer</h3>
      <button onClick={() => startTimer(10)}>Start 10s</button>
      <button onClick={() => setIsPaused(!isPaused)}>{isPaused ? "Resume" : "Pause"}</button>
      <p>{(timeRemaining / 1000).toFixed(2)}s</p>
    </div>
  );
};

export default CountdownTimer;