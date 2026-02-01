import { useState, useEffect, useRef } from "react";

export default function CountdownTimer() {
  const defaultTime = 10; // default seconds

  const [inputSeconds, setInputSeconds] = useState(defaultTime);
  const [timeRemaining, setTimeRemaining] = useState(defaultTime * 1000);
  const [status, setStatus] = useState("idle"); // idle, running, paused, completed

  const intervalRef = useRef(null);
  const endTimestampRef = useRef(null);

  // Format milliseconds to mm:ss:ms
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = ms % 1000;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}:${String(Math.floor(milliseconds / 10)).padStart(2, "0")}`;
  };

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem("advTimerTime", timeRemaining);
    localStorage.setItem("advTimerStatus", status);
    if (endTimestampRef.current) {
      localStorage.setItem("advTimerEnd", endTimestampRef.current);
    }
  }, [timeRemaining, status]);

  // Load state on mount
  useEffect(() => {
    const savedTime = Number(localStorage.getItem("advTimerTime"));
    const savedStatus = localStorage.getItem("advTimerStatus");
    const savedEnd = Number(localStorage.getItem("advTimerEnd"));

    if (savedTime && savedStatus) {
      setTimeRemaining(savedTime);
      setStatus(savedStatus);
      if (savedEnd) endTimestampRef.current = savedEnd;
    }
  }, []);

  // Timer effect
  useEffect(() => {
    if (status === "running") {
      intervalRef.current = setInterval(() => {
        const remaining = endTimestampRef.current - Date.now();
        if (remaining <= 0) {
          clearInterval(intervalRef.current);
          setTimeRemaining(0);
          setStatus("completed");
        } else {
          setTimeRemaining(remaining);
        }
      }, 10); // 10ms precision

      return () => clearInterval(intervalRef.current);
    }
  }, [status]);

  // Input change handler
  const handleInputChange = (e) => {
    const val = e.target.value.replace(/\D/, ""); // allow only digits
    setInputSeconds(val ? parseInt(val) : "");
  };

  // Start timer
  const handleStart = () => {
    const ms = inputSeconds * 1000;
    setTimeRemaining(ms);
    endTimestampRef.current = Date.now() + ms;
    setStatus("running");
  };

  // Pause timer
  const handlePause = () => {
    setStatus("paused");
    clearInterval(intervalRef.current);
  };

  // Resume timer
  const handleResume = () => {
    endTimestampRef.current = Date.now() + timeRemaining;
    setStatus("running");
  };

  // Reset timer
  const handleReset = () => {
    clearInterval(intervalRef.current);
    setTimeRemaining(inputSeconds * 1000);
    setStatus("idle");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Countdown Timer</h2>

      {/* Timer Configuration */}
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Set Timer (seconds)</label>
        <input
          type="number"
          min="1"
          value={inputSeconds}
          onChange={handleInputChange}
          disabled={status === "running"}
          className="border p-2 w-full rounded"
        />
      </div>

      {/* Timer Display */}
      <div className="text-3xl font-mono text-center mb-2">
        {formatTime(timeRemaining)}
      </div>
      <p className="text-center font-semibold mb-4">
        Status:{" "}
        <span
          className={
            status === "running"
              ? "text-green-500"
              : status === "paused"
              ? "text-yellow-500"
              : status === "completed"
              ? "text-red-500"
              : "text-gray-500"
          }
        >
          {status === "completed" ? "Time's up!" : status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </p>

      {/* Timer Controls */}
      <div className="flex justify-center gap-2 flex-wrap">
        {status !== "completed" && (
          <button
            onClick={handleStart}
            disabled={status === "running"}
            className="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Start
          </button>
        )}
        <button
          onClick={handlePause}
          disabled={status !== "running"}
          className="bg-yellow-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Pause
        </button>
        <button
          onClick={handleResume}
          disabled={status !== "paused"}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Resume
        </button>
        <button
          onClick={handleReset}
          disabled={status === "running" || status === "idle"}
          className="bg-red-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
