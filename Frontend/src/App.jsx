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
  // Add state for mask visibility
  const [areMasksVisible, setAreMasksVisible] = useState(true);

  return (
    <div id="app-container">
      <Header />
      <main id="app-main">
        <Toolbar
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          onApplyColor={() => setApplyColorTrigger(c => c + 1)}
          onDownload={() => setDownloadTrigger(c => c + 1)}
          // Pass visibility state and setter to the Toolbar
          areMasksVisible={areMasksVisible}
          onToggleMasks={() => setAreMasksVisible(v => !v)}
        />
        <CanvasDisplay
          imageUrl={imageUrl}
          setImageUrl={setImageUrl}
          selectedColor={selectedColor}
          applyColorTrigger={applyColorTrigger}
          downloadTrigger={downloadTrigger}
          // Pass visibility state to the Canvas
          areMasksVisible={areMasksVisible}
        />
      </main>
    </div>
  );
}

export default App;