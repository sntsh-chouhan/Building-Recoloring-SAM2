import { Download, Layers, Eye, EyeOff, Pencil } from 'lucide-react';
import ColorPalette from './ColorPalette';

// Receive the new visibility props
export default function Toolbar({ 
  selectedColor, 
  setSelectedColor, 
  onApplyColor, 
  onDownload, 
  areMasksVisible, 
  onToggleMasks 
}) {
  return (
    <aside id="toolbar">
      <ColorPalette
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
      />
      <div className="tool-section">
        <h3>Tools</h3>
        {/* Add onClick handler and make icon/text dynamic */}
        <button className="tool-button" onClick={onToggleMasks}>
          {areMasksVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          {areMasksVisible ? 'Hide Masks' : 'Show Masks'}
        </button>
        <button className="tool-button primary" onClick={onApplyColor}>
          <Pencil size={18} /> Apply Color
        </button>
        <button className="tool-button secondary" onClick={onDownload}>
          <Download size={18} /> Download Image
        </button>
      </div>
    </aside>
  );
}