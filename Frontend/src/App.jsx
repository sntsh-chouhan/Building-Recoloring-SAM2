import Header from './components/Header';
import Toolbar from './components/Toolbar';
import CanvasDisplay from './components/CanvasDisplay';
import './App.css'; // Import our stylesheet

function App() {
  return (
    <div id="app-container">
      <Header />
      <main id="app-main">
        <Toolbar />
        <CanvasDisplay />
      </main>
    </div>
  );
}

export default App;