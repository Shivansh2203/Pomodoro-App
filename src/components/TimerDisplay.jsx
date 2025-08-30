import { labelFor } from '../Helpers.js'; 

export default function TimerDisplay({ mm, ss, progress, isRunning, mode }) {
  const radius = 96;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative my-6 flex justify-center items-center">
      <svg width={220} height={220} className="block">
        <circle cx={110} cy={110} r={radius} stroke="#1f2937" strokeWidth={strokeWidth} fill="none" />
        <circle
          cx={110}
          cy={110}
          r={radius}
          stroke="#3b82f6"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform="rotate(-90 110 110)"
          className="transition-all duration-100 ease-linear"
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-6xl font-extrabold">{mm}:{ss}</div>
        <div className="opacity-75 mt-2 text-sm">
          {isRunning ? 'Running' : 'Paused'} • {labelFor(mode)}
        </div>
      </div>
    </div>
  );
}