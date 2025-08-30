export default function Controls({ isRunning, startPause, reset, skip }) {
  return (
    <div className="flex gap-2">
      <button className="flex-1 btn bg-blue-600 hover:bg-blue-500 text-white" onClick={startPause}>
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-gray-200" onClick={reset}>
        Reset
      </button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-gray-200" onClick={skip}>
        Skip
      </button>
    </div>
  );
}