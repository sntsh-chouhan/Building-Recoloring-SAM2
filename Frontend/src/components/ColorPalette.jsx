export default function ColorPalette() {
  const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

  return (
    <div id="color-palette">
      <h3>Select Color</h3>
      <div id="color-swatches">
        {colors.map((color) => (
          <div
            key={color}
            className="color-swatch"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}