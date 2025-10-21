import React, { useRef, useState } from "react";

export const StopWatch = () => {
  const [seconds, setSeconds] = useState(0);

  const intervalRef = useRef(null);
  // console.log(intervalRef)

  const handleStart = () => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1); // read react useref() document to understand clearly..
    }, 1000);

    intervalRef.current = timer;
  };

  const handleStop = () => {
    const timer = intervalRef.current;
    clearInterval(timer);
  };
  return (
    <div>
      <h1 className="mx-6">Time:{seconds}</h1>
      <div className="m-2">
        <button
          type="button"
          className="px-2 py-2 bg-amber-500 mx-2 rounded-lg"
          onClick={handleStart}
        >
          Start
        </button>
        <button
          type="button"
          className="px-2 py-2 bg-amber-500 mx-2 rounded-lg"
          onClick={handleStop}
        >
          Stop
        </button>
        <button
          type="button"
          className="px-2 py-2 bg-amber-500 mx-2 rounded-lg"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
