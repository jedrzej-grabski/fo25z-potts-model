import { Slider } from './Slider';
import { PlaybackControls } from './PlaybackControls';
import { PresetButtons } from './PresetButtons';
import { StatsDisplay } from './StatsDisplay';

export function ControlPanel({
  temperature,
  numStates,
  stepsPerFrame,
  gridSize,
  setTemperature,
  setNumStates,
  setStepsPerFrame,
  setGridSize,
  isRunning,
  play,
  pause,
  reset,
  step,
  presets,
  fps,
  stepsPerSecond,
  energy
}) {
  return (
    <div className="control-panel">
      <div className="panel-header">
        <h1>Potts Model</h1>
        <p className="panel-subtitle">
        </p>
      </div>

      <StatsDisplay
        fps={fps}
        stepsPerSecond={stepsPerSecond}
        energy={energy}
        gridSize={gridSize}
      />

      <PlaybackControls
        isRunning={isRunning}
        onPlay={play}
        onPause={pause}
        onReset={reset}
        onStep={step}
      />

      <div className="sliders-section">
        <Slider
          label="Temperature"
          value={temperature}
          min={0.01}
          max={2.5}
          step={0.01}
          onChange={setTemperature}
          formatValue={(v) => v.toFixed(2)}
          description="Controls thermal fluctuations. Low values create ordered domains, high values produce chaos."
        />

        <Slider
          label="States (q)"
          value={numStates}
          min={2}
          max={10}
          step={1}
          onChange={setNumStates}
          description="Number of possible spin states."
        />

        <Slider
          label="Speed"
          value={stepsPerFrame}
          min={100}
          max={10000}
          step={100}
          onChange={setStepsPerFrame}
          formatValue={(v) => v.toLocaleString()}
          description="Monte Carlo steps per frame."
        />

        <Slider
          label="Grid Size"
          value={gridSize}
          min={50}
          max={300}
          step={10}
          onChange={setGridSize}
          description="Lattice dimensions."
        />
      </div>

      <PresetButtons presets={presets} />

      <div className="keyboard-hints">
        <span><kbd>Space</kbd> Play/Pause</span>
        <span><kbd>R</kbd> Reset</span>
      </div>
    </div>
  );
}
