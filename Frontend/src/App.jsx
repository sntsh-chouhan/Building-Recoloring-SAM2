import { useState } from 'react';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import CanvasDisplay from './components/CanvasDisplay';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [selectedColor, setSelectedColor] = useState('#ef4444');
  const [applyColorTrigger, setApplyColorTrigger] = useState(0);
  const [downloadTrigger, setDownloadTrigger] = useState(0);
  const [areMasksVisible, setAreMasksVisible] = useState(true);
  // Add state trigger for the undo action
  const [undoTrigger, setUndoTrigger] = useState(0);

  return (
    <div id="app-container">
      <Header />
      <main id="app-main">
        <Toolbar
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          onApplyColor={() => setApplyColorTrigger(c => c + 1)}
          onDownload={() => setDownloadTrigger(c => c + 1)}
          areMasksVisible={areMasksVisible}
          onToggleMasks={() => setAreMasksVisible(v => !v)}
          // Pass the undo trigger setter to the Toolbar
          onUndo={() => setUndoTrigger(c => c + 1)}
        />
        <CanvasDisplay
          imageUrl={imageUrl}
          setImageUrl={setImageUrl}
          selectedColor={selectedColor}
          applyColorTrigger={applyColorTrigger}
          downloadTrigger={downloadTrigger}
          areMasksVisible={areMasksVisible}
          // Pass the undo trigger itself to the Canvas
          undoTrigger={undoTrigger}
        />
      </main>
    </div>
  );
}

export default App;