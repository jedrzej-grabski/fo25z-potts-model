export function StatsDisplay({ fps, stepsPerSecond, energy, gridSize }) {
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="stats-display">
      <div className="stat-item">
        <span className="stat-label">FPS</span>
        <span className="stat-value">{fps}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Steps/s</span>
        <span className="stat-value">{formatNumber(stepsPerSecond)}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Energy</span>
        <span className="stat-value">{formatNumber(energy)}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Grid</span>
        <span className="stat-value">{gridSize}x{gridSize}</span>
      </div>
    </div>
  );
}
