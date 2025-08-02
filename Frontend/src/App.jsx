import { useState } from 'react';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import CanvasDisplay from './components/CanvasDisplay';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState(null);

  return (
    <div id="app-container">
      <Header />
      <main id="app-main">
        <Toolbar />
        <CanvasDisplay imageUrl={imageUrl} setImageUrl={setImageUrl} />
      </main>
    </div>
  );
}

export default App;