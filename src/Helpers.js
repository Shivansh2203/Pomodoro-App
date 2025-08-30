export function getModeMinutes(mode, s) { 
  return mode === 'focus' ? s.focus : mode === 'short' ? s.short : s.long; 
}

export function clampInt(v, min, max) { 
  let n = Math.round(Number(v) || 0); 
  return Math.min(max, Math.max(min, n)); 
}

export function formatMMSS(total) { 
  const m = String(Math.floor(total / 60)).padStart(2, '0'); 
  const s = String(total % 60).padStart(2, '0'); 
  return [m, s]; 
}

export function labelFor(m) { 
  return m === 'focus' ? 'Focus' : m === 'short' ? 'Short Break' : 'Long Break'; 
}