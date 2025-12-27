import React, { useEffect, useState } from "react";
function Timer() {
  const [countDown, setCountdown] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timeInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timeInterval);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timeInterval);
  }, [running]);

  const handleStart = () => {
    setRunning(true);
  };

  const handleStop = () => {
    setRunning(false);
  };

  const handleReset = () => {
    setCountdown(60);
    setRunning(false);
  };

  // Timer Alert => setTimeout
  useEffect(() => {
    const alerTimeout = setTimeout(() => {
      alert("Timer Alert");
    }, 10000);

    return () => clearTimeout(alerTimeout);
  }, []);
  return (
    <>
      {" "}
      <h1>{countDown}</h1>
      <div
        style={{
          textAlign: "center",
          gap: "20px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  );
}

export default Timer;
