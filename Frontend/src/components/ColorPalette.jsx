// src/components/ColorPalette.jsx

// Receive the color props
export default function ColorPalette({ selectedColor, setSelectedColor }) {
  const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

  return (
    <div id="color-palette">
      <h3>Select Color</h3>
      <div id="color-swatches">
        {colors.map((color) => (
          <div
            key={color}
            // Add 'selected' class if it's the active color
            className={`color-swatch ${selectedColor === color ? 'selected' : ''}`}
            style={{ backgroundColor: color }}
            // Set the color when clicked
            onClick={() => setSelectedColor(color)}
          />
        ))}
      </div>
    </div>
  );
}