export function PresetButtons({ presets }) {
  const presetList = [
    {
      id: 'criticalPoint',
      label: 'Critical Point',
      description: 'Near phase transition - domains form and dissolve'
    },
    {
      id: 'ordered',
      label: 'Ordered',
      description: 'Low temperature - stable domain formation'
    },
    {
      id: 'disordered',
      label: 'Disordered',
      description: 'High temperature - chaotic, no domains'
    },
    {
      id: 'ising',
      label: 'Ising Model',
      description: 'Classic q=2 magnetic spin model'
    }
  ];

  return (
    <div className="preset-buttons">
      <div className="preset-header">Presets</div>
      <div className="preset-grid">
        {presetList.map(preset => (
          <button
            key={preset.id}
            className="preset-button"
            onClick={presets[preset.id]}
            title={preset.description}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
