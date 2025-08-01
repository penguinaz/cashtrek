import "./App.css";
import React, { useState, useRef } from "react";
import Form from "./Form/Form";
import Timer from "./Timer/Timer";

function App() {
  const tickRate = 17;
  const [isPaused, setIsPaused] = useState(true);
  const [current, setCurrent] = useState(0);
  const [intervalId, setIntervalId] = useState(null);
  const [target, setTarget] = useState("");
  const [time, setTime] = useState("");

  const handleTargetChange = (e) => {
    setTarget(e.target.value);
  };

  const handleTimeChange = (e) => {
    setTime(e.target.value);
  };

  const handleTimerStart = () => {
    if (intervalId) return;
    if (!isPaused) setCurrent(0);
    setIsPaused(false);
    const count = Number(target) / ((Number(time) * 1000) / tickRate);
    const interval = setInterval(() => {
      setCurrent((prev) => {
        const next = prev + count;
        if (next >= target) {
          clearInterval(interval);
          setIntervalId(null);
          return Number(target);
        }
        return next;
      });
    }, tickRate);

    setIntervalId(interval);
  };

  const handleStartPause = () => {
    if (intervalId) {
      setIsPaused(true);
      clearInterval(intervalId);
      setIntervalId(null);
    } else {
      handleTimerStart();
    }
  };

  const handleReset = () => {
    clearInterval(intervalId);
    setIntervalId(null);
    setIsPaused(true);
    setCurrent(0);
  };

  return (
    <div className="page">
      <div className="page__container">
        <h1 className="page__title">CA$HTREK</h1>
        <div className="page__form">
          <Form
            time={time}
            target={target}
            handleTimeChange={handleTimeChange}
            handleTargetChange={handleTargetChange}
            handleReset={handleReset}
            handleStartPause={handleStartPause}
            intervalId={intervalId}
          ></Form>
          <Timer current={current.toFixed(2)} target={target}></Timer>
        </div>
      </div>
    </div>
  );
}

export default App;
