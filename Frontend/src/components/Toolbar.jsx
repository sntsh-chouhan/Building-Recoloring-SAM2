import { Download, Layers, Palette, Pencil } from 'lucide-react';
import ColorPalette from './ColorPalette';

export default function Toolbar() {
  return (
    <aside id="toolbar">
      <ColorPalette />
      <div className="tool-section">
        <h3>Tools</h3>
        <button className="tool-button">
          <Layers size={18} /> Toggle All Masks
        </button>
        <button className="tool-button primary">
          <Pencil size={18} /> Apply Color
        </button>
        <button className="tool-button secondary">
          <Download size={18} /> Download Image
        </button>
      </div>
    </aside>
  );
}