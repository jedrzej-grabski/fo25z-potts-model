# Potts Model Simulation

An interactive Monte Carlo simulation of the q-state Potts model built with React and Vite.

## Overview

The Potts model is a generalization of the Ising model in statistical mechanics. This simulation visualizes phase transitions in a 2D lattice where each site can take one of q discrete states. The system evolves using the Metropolis-Hastings algorithm.

## Features

- **Interactive Controls**: Real-time adjustment of temperature, number of states, and simulation speed
- **Preset Configurations**: Quick access to interesting parameter combinations (Critical Point, Ordered, Disordered, Ising Model)
- **Performance Metrics**: Live FPS, steps/second, and energy tracking
- **Keyboard Shortcuts**: Space (play/pause), R (reset)
- **Dark Scientific Theme**: Modern UI with cyan/magenta accents

## Development

### Prerequisites
- Node.js 18+ and npm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at `http://localhost:3000/`

## GitHub Pages Deployment

This project is configured to automatically deploy to GitHub Pages.

### Automatic Deployment

1. **Enable GitHub Pages**: First time setup only
   - Go to your GitHub repository
   - Navigate to **Settings → Pages**
   - Under "Build and deployment":
     - Source: **GitHub Actions**

2. **Push to GitHub**: Push your code to the `main` branch
   ```bash
   git add .
   git commit -m "Deploy Potts Model simulation"
   git push origin main
   ```

3. **Automatic Build**: GitHub Actions will automatically:
   - Install dependencies
   - Build the production bundle
   - Deploy to GitHub Pages

4. **Access Your Site**: After the workflow completes (1-2 minutes), your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/fo25z-potts-model/
   ```

### Check Deployment Status

- Go to your GitHub repository
- Click the **Actions** tab to see workflow status
- Once complete, the green checkmark appears and your site is live!

### Manual Build

To test the production build locally:

```bash
npm run build
```

The output will be in the `public/` directory.

## Project Structure

```
fo25z-potts-model/
├── src/
│   ├── components/          # React components
│   │   ├── SimulationCanvas.jsx
│   │   ├── ControlPanel.jsx
│   │   ├── Slider.jsx
│   │   ├── PlaybackControls.jsx
│   │   ├── PresetButtons.jsx
│   │   └── StatsDisplay.jsx
│   ├── hooks/
│   │   └── usePottsSimulation.js   # Main simulation logic
│   ├── utils/
│   │   └── pottsModel.js           # Core Potts model functions
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── .gitlab-ci.yml          # GitLab Pages deployment config
```

## Physics Background

### Energy
The system's energy is calculated from nearest-neighbor interactions:
- Energy decreases when neighboring spins match
- Lower energy = more ordered (large domains)
- Higher energy = more disordered (random)

### Temperature
- **Low T**: Thermal fluctuations are weak, ordered domains form
- **High T**: Thermal energy dominates, system appears random
- **Critical T**: Phase transition point where domains fluctuate

### Presets
- **Critical Point** (T=0.7, q=4): Near phase transition
- **Ordered** (T=0.3): Low temperature, stable domains
- **Disordered** (T=2.0): High temperature, chaotic
- **Ising Model** (T=0.5, q=2): Classic 2-state magnetic model

## License

MIT
