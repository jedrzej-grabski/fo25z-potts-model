import { useEffect } from 'react';
import { usePottsSimulation } from './hooks/usePottsSimulation';
import { SimulationCanvas } from './components/SimulationCanvas';
import { ControlPanel } from './components/ControlPanel';

function App() {
  const simulation = usePottsSimulation();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          simulation.toggle();
          break;
        case 'KeyR':
          e.preventDefault();
          simulation.reset();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [simulation]);

  return (
    <div className="app">
      <div className="simulation-area">
        <SimulationCanvas
          grid={simulation.grid}
          gridSize={simulation.gridSize}
          colorPalette={simulation.colorPalette}
        />
      </div>
      <ControlPanel
        temperature={simulation.temperature}
        numStates={simulation.numStates}
        stepsPerFrame={simulation.stepsPerFrame}
        gridSize={simulation.gridSize}
        setTemperature={simulation.setTemperature}
        setNumStates={simulation.setNumStates}
        setStepsPerFrame={simulation.setStepsPerFrame}
        setGridSize={simulation.setGridSize}
        isRunning={simulation.isRunning}
        play={simulation.play}
        pause={simulation.pause}
        reset={simulation.reset}
        step={simulation.step}
        presets={simulation.presets}
        fps={simulation.fps}
        stepsPerSecond={simulation.stepsPerSecond}
        energy={simulation.energy}
      />
    </div>
  );
}

export default App;
