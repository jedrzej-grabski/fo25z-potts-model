
export function initializeGrid(size, numStates) {
  const grid = new Uint8Array(size * size);
  for (let i = 0; i < grid.length; i++) {
    grid[i] = Math.floor(Math.random() * numStates);
  }
  return grid;
}

export function calculateEnergyChange(grid, size, x, y, oldState, newState, J = 1) {
  let energyOld = 0;
  let energyNew = 0;

  const neighbors = [
    { dx: 0, dy: 1 },
    { dx: 0, dy: -1 },
    { dx: 1, dy: 0 },
    { dx: -1, dy: 0 }
  ];

  for (const { dx, dy } of neighbors) {
    const nx = (x + dx + size) % size;
    const ny = (y + dy + size) % size;
    const neighborState = grid[nx + ny * size];

    if (neighborState === oldState) energyOld -= J;
    if (neighborState === newState) energyNew -= J;
  }

  return energyNew - energyOld;
}

export function metropolisSteps(grid, size, numStates, temperature, steps, J = 1) {
  let accepted = 0;

  for (let s = 0; s < steps; s++) {
    const x = Math.floor(Math.random() * size);
    const y = Math.floor(Math.random() * size);
    const index = x + y * size;

    const currentState = grid[index];
    const newState = Math.floor(Math.random() * numStates);

    if (currentState !== newState) {
      const deltaE = calculateEnergyChange(grid, size, x, y, currentState, newState, J);

      if (deltaE <= 0 || Math.random() < Math.exp(-deltaE / temperature)) {
        grid[index] = newState;
        accepted++;
      }
    }
  }

  return accepted;
}

export function calculateTotalEnergy(grid, size, J = 1) {
  let energy = 0;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const state = grid[x + y * size];

      const rightNeighbor = grid[((x + 1) % size) + y * size];
      const downNeighbor = grid[x + ((y + 1) % size) * size];

      if (state === rightNeighbor) energy -= J;
      if (state === downNeighbor) energy -= J;
    }
  }

  return energy;
}

export function getStateColor(state, numStates) {
  const hue = (state / numStates) * 360;
  return `hsl(${hue}, 80%, 55%)`;
}

export function generateColorPalette(numStates) {
  const colors = [];
  for (let i = 0; i < numStates; i++) {
    colors.push(getStateColor(i, numStates));
  }
  return colors;
}
