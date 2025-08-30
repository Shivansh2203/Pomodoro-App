import React from 'react';
import { getModeMinutes, labelFor } from '../Helpers.js'; 

export default function ModeSelector({ mode, setMode, setIsRunning, setSeconds, settings }) {
  const handleModeChange = newMode => {
    setMode(newMode);
    setIsRunning(false);
    setSeconds(getModeMinutes(newMode, settings) * 60);
  };

  return (
    <div className="grid grid-cols-3 gap-2 my-4">
      {['focus', 'short', 'long'].map(m => (
        <button
          key={m}
          className={`btn ${mode === m ? 'bg-gray-800 border border-gray-700' : 'bg-transparent text-gray-400 hover:bg-gray-800'}`}
          onClick={() => handleModeChange(m)}
        >
          {labelFor(m)}
        </button>
      ))}
    </div>
  );
}