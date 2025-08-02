// src/App.jsx

import { useState } from 'react';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import CanvasDisplay from './components/CanvasDisplay';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState(null);
  // Add state for the selected color
  const [selectedColor, setSelectedColor] = useState('#ef4444'); // Default to the first color

  return (
    <div id="app-container">
      <Header />
      <main id="app-main">
        {/* Pass color state down to the Toolbar */}
        <Toolbar
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
        />
        <CanvasDisplay imageUrl={imageUrl} setImageUrl={setImageUrl} />
      </main>
    </div>
  );
}

export default App;