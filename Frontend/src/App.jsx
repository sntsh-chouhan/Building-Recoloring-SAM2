import { useState } from 'react';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import CanvasDisplay from './components/CanvasDisplay';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [selectedColor, setSelectedColor] = useState('#ef4444');
  
  // Add state triggers for our buttons
  const [applyColorTrigger, setApplyColorTrigger] = useState(0);
  const [downloadTrigger, setDownloadTrigger] = useState(0);

  return (
    <div id="app-container">
      <Header />
      <main id="app-main">
        <Toolbar
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          // Pass the trigger setters to the Toolbar
          onApplyColor={() => setApplyColorTrigger(c => c + 1)}
          onDownload={() => setDownloadTrigger(c => c + 1)}
        />
        <CanvasDisplay
          imageUrl={imageUrl}
          setImageUrl={setImageUrl}
          selectedColor={selectedColor}
          // Pass the triggers themselves to the Canvas
          applyColorTrigger={applyColorTrigger}
          downloadTrigger={downloadTrigger}
        />
      </main>
    </div>
  );
}

export default App;