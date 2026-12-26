export const fmtClock = (sec: number): string => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const fmtDur = (sec: number): string => {
  if (!sec || sec <= 0) return '0d';
  if (sec < 60) return `${Math.round(sec)}d`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return s > 0 ? `${m}m ${s}d` : `${m}m`;
};
