import { useState, useRef, useCallback, useEffect } from 'react';
import {
  initializeGrid,
  metropolisSteps,
  calculateTotalEnergy,
  generateColorPalette
} from '../utils/pottsModel';

const DEFAULT_CONFIG = {
  gridSize: 150,
  numStates: 4,
  temperature: 0.7,
  stepsPerFrame: 2000
};

export function usePottsSimulation(initialConfig = {}) {
  const config = { ...DEFAULT_CONFIG, ...initialConfig };

  const [gridSize, setGridSize] = useState(config.gridSize);
  const [numStates, setNumStates] = useState(config.numStates);
  const [temperature, setTemperature] = useState(config.temperature);
  const [stepsPerFrame, setStepsPerFrame] = useState(config.stepsPerFrame);

  const [isRunning, setIsRunning] = useState(true);
  const [grid, setGrid] = useState(() => initializeGrid(config.gridSize, config.numStates));
  const [colorPalette, setColorPalette] = useState(() => generateColorPalette(config.numStates));

  const [fps, setFps] = useState(0);
  const [stepsPerSecond, setStepsPerSecond] = useState(0);
  const [energy, setEnergy] = useState(0);

  const gridRef = useRef(grid);
  const animationRef = useRef(null);
  const lastTimeRef = useRef(performance.now());
  const frameCountRef = useRef(0);
  const totalStepsRef = useRef(0);
  const statsIntervalRef = useRef(null);

  useEffect(() => {
    gridRef.current = grid;
  }, [grid]);

  useEffect(() => {
    setColorPalette(generateColorPalette(numStates));
  }, [numStates]);

  const reset = useCallback(() => {
    const newGrid = initializeGrid(gridSize, numStates);
    gridRef.current = newGrid;
    setGrid(newGrid);
    totalStepsRef.current = 0;
  }, [gridSize, numStates]);

  const handleNumStatesChange = useCallback((newNumStates) => {
    setNumStates(newNumStates);
    const newGrid = initializeGrid(gridSize, newNumStates);
    gridRef.current = newGrid;
    setGrid(newGrid);
  }, [gridSize]);

  const handleGridSizeChange = useCallback((newSize) => {
    setGridSize(newSize);
    const newGrid = initializeGrid(newSize, numStates);
    gridRef.current = newGrid;
    setGrid(newGrid);
  }, [numStates]);

  const step = useCallback(() => {
    const currentGrid = gridRef.current;
    metropolisSteps(currentGrid, gridSize, numStates, temperature, stepsPerFrame);
    setGrid(new Uint8Array(currentGrid));
  }, [gridSize, numStates, temperature, stepsPerFrame]);

  useEffect(() => {
    if (!isRunning) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    const animate = () => {
      const currentGrid = gridRef.current;
      metropolisSteps(currentGrid, gridSize, numStates, temperature, stepsPerFrame);

      setGrid(new Uint8Array(currentGrid));

      frameCountRef.current++;
      totalStepsRef.current += stepsPerFrame;

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, gridSize, numStates, temperature, stepsPerFrame]);

  useEffect(() => {
    statsIntervalRef.current = setInterval(() => {
      const now = performance.now();
      const elapsed = (now - lastTimeRef.current) / 1000;

      if (elapsed > 0) {
        setFps(Math.round(frameCountRef.current / elapsed));
        setStepsPerSecond(Math.round(totalStepsRef.current / elapsed));
      }

      // Calculate energy periodically (expensive operation)
      if (gridRef.current) {
        setEnergy(calculateTotalEnergy(gridRef.current, gridSize));
      }

      frameCountRef.current = 0;
      totalStepsRef.current = 0;
      lastTimeRef.current = now;
    }, 1000);

    return () => {
      if (statsIntervalRef.current) {
        clearInterval(statsIntervalRef.current);
      }
    };
  }, [gridSize]);

  const play = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const toggle = useCallback(() => setIsRunning(r => !r), []);

  const presets = {
    criticalPoint: () => {
      setTemperature(0.7);
      handleNumStatesChange(4);
    },
    ordered: () => {
      setTemperature(0.3);
    },
    disordered: () => {
      setTemperature(2.0);
    },
    ising: () => {
      setTemperature(0.5);
      handleNumStatesChange(2);
    }
  };

  return {
    grid,
    gridSize,
    colorPalette,

    numStates,
    temperature,
    stepsPerFrame,

    setTemperature,
    setNumStates: handleNumStatesChange,
    setGridSize: handleGridSizeChange,
    setStepsPerFrame,

    isRunning,
    play,
    pause,
    toggle,
    reset,
    step,

    fps,
    stepsPerSecond,
    energy,

    presets
  };
}
