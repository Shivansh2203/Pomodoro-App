import { clampInt } from '../Helpers';

export default function Settings({ settings, setSettings, mode, reset, DEFAULTS }) {
  const handleApply = () => {
    reset();
  };

  return (
    <details className="mt-4 border-t border-gray-800 pt-4">
      <summary className="cursor-pointer text-gray-400 hover:text-gray-200 font-semibold">Settings</summary>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <label className="flex flex-col">
          <small className="text-gray-400">Focus (min)</small>
          <input
            type="number"
            value={settings.focus}
            onChange={e => setSettings(s => ({ ...s, focus: clampInt(e.target.value, 1, 180) }))}
            className="input"
          />
        </label>
        <label className="flex flex-col">
          <small className="text-gray-400">Short (min)</small>
          <input
            type="number"
            value={settings.short}
            onChange={e => setSettings(s => ({ ...s, short: clampInt(e.target.value, 1, 60) }))}
            className="input"
          />
        </label>
        <label className="flex flex-col">
          <small className="text-gray-400">Long (min)</small>
          <input
            type="number"
            value={settings.long}
            onChange={e => setSettings(s => ({ ...s, long: clampInt(e.target.value, 1, 60) }))}
            className="input"
          />
        </label>
        <label className="flex flex-col">
          <small className="text-gray-400">Long every</small>
          <input
            type="number"
            value={settings.longEvery}
            onChange={e => setSettings(s => ({ ...s, longEvery: clampInt(e.target.value, 2, 12) }))}
            className="input"
          />
        </label>
      </div>
      <div className="flex gap-2 mt-4">
        <button className="btn bg-gray-700 hover:bg-gray-600 text-gray-200" onClick={() => setSettings(DEFAULTS)}>
          Defaults
        </button>
        <button className="btn bg-gray-700 hover:bg-gray-600 text-gray-200" onClick={handleApply}>
          Apply
        </button>
      </div>
      <div className="mt-4 text-sm opacity-80 text-gray-500">
        Shortcuts: <kbd className="kbd">Space</kbd> start/pause • <kbd className="kbd">R</kbd> reset • <kbd className="kbd">S</kbd> skip
      </div>
    </details>
  );
}