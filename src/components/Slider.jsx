export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  description,
  formatValue = (v) => v
}) {
  return (
    <div className="slider-control">
      <div className="slider-header">
        <label className="slider-label">{label}</label>
        <span className="slider-value">{formatValue(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="slider-input"
      />
      {description && <p className="slider-description">{description}</p>}
    </div>
  );
}
