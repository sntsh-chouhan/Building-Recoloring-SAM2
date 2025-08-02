import { Download, Eye, EyeOff, Pencil, Undo2 } from 'lucide-react';
import ColorPalette from './ColorPalette';

// Receive the new onUndo prop
export default function Toolbar({ 
  selectedColor, 
  setSelectedColor, 
  onApplyColor, 
  onDownload, 
  areMasksVisible, 
  onToggleMasks,
  onUndo
}) {
  return (
    <aside id="toolbar">
      <ColorPalette
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
      />
      <div className="tool-section">
        <h3>Tools</h3>
        {/* Add the Undo button */}
        <button className="tool-button" onClick={onUndo}>
          <Undo2 size={18} /> Undo Last Step
        </button>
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