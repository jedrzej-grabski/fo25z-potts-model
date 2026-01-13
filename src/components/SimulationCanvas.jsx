import { useRef, useEffect } from 'react';

const CELL_SIZE = 4;

export function SimulationCanvas({ grid, gridSize, colorPalette }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !grid) return;

    const ctx = canvas.getContext('2d');
    const imageData = ctx.createImageData(gridSize, gridSize);
    const data = imageData.data;

    const rgbColors = colorPalette.map(color => {
      const match = color.match(/hsl\((\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?)%,\s*(\d+(?:\.\d+)?)%\)/);
      if (match) {
        const h = parseFloat(match[1]) / 360;
        const s = parseFloat(match[2]) / 100;
        const l = parseFloat(match[3]) / 100;
        return hslToRgb(h, s, l);
      }
      return [255, 0, 255];
    });

    // Fill image data
    for (let i = 0; i < grid.length; i++) {
      const color = rgbColors[grid[i]] || rgbColors[0];
      const idx = i * 4;
      data[idx] = color[0];     // R
      data[idx + 1] = color[1]; // G
      data[idx + 2] = color[2]; // B
      data[idx + 3] = 255;      // A
    }

    // Draw scaled
    ctx.imageSmoothingEnabled = false;
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = gridSize;
    tempCanvas.height = gridSize;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.putImageData(imageData, 0, 0);

    ctx.drawImage(tempCanvas, 0, 0, gridSize * CELL_SIZE, gridSize * CELL_SIZE);
  }, [grid, gridSize, colorPalette]);

  return (
    <div className="canvas-container">
      <canvas
        ref={canvasRef}
        width={gridSize * CELL_SIZE}
        height={gridSize * CELL_SIZE}
        className="simulation-canvas"
      />
    </div>
  );
}

function hslToRgb(h, s, l) {
  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}
