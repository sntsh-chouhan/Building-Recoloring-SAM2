import { Download, Layers, Pencil } from 'lucide-react';
import ColorPalette from './ColorPalette';

// Receive the new 'on' functions as props
export default function Toolbar({ selectedColor, setSelectedColor, onApplyColor, onDownload }) {
  return (
    <aside id="toolbar">
      <ColorPalette
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
      />
      <div className="tool-section">
        <h3>Tools</h3>
        <button className="tool-button">
          <Layers size={18} /> Toggle All Masks
        </button>
        {/* Add onClick handler */}
        <button className="tool-button primary" onClick={onApplyColor}>
          <Pencil size={18} /> Apply Color
        </button>
        {/* Add onClick handler */}
        <button className="tool-button secondary" onClick={onDownload}>
          <Download size={18} /> Download Image
        </button>
      </div>
    </aside>
  );
}