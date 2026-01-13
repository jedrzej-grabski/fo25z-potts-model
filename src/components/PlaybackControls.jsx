export function PlaybackControls({ isRunning, onPlay, onPause, onReset, onStep }) {
  return (
    <div className="playback-controls">
      <button
        className={`control-button ${isRunning ? 'active' : ''}`}
        onClick={isRunning ? onPause : onPlay}
        title={isRunning ? 'Pause (Space)' : 'Play (Space)'}
      >
        {isRunning ? (
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        )}
        <span>{isRunning ? 'Pause' : 'Play'}</span>
      </button>

      <button
        className="control-button"
        onClick={onStep}
        disabled={isRunning}
        title="Step forward one frame"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <polygon points="4,3 14,12 4,21" />
          <rect x="16" y="3" width="4" height="18" />
        </svg>
        <span>Step</span>
      </button>

      <button
        className="control-button"
        onClick={onReset}
        title="Reset grid (R)"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
        </svg>
        <span>Reset</span>
      </button>
    </div>
  );
}
