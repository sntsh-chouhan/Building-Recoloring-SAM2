import { useRef, useEffect, useState } from 'react';
import { fabric } from 'fabric';
import ImageUploader from './ImageUploader';
import { getMaskForPoint } from '../services/mockSamService';

export default function CanvasDisplay({ 
  imageUrl, 
  setImageUrl, 
  selectedColor, 
  applyColorTrigger, 
  downloadTrigger,
  areMasksVisible,
  undoTrigger
}) {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const [masks, setMasks] = useState([]);
  const [colorizedObjects, setColorizedObjects] = useState([]);
  const [history, setHistory] = useState([]);

  // This hook saves a new state to history after color is applied
  useEffect(() => {
    if (applyColorTrigger === 0) return;
    const canvas = fabricCanvasRef.current;
    if (!canvas || masks.length === 0) return;

    const newColorized = masks.map(mask => {
      mask.set({ fill: selectedColor, stroke: 'transparent', visible: areMasksVisible });
      return mask;
    });
    setColorizedObjects(prev => [...prev, ...newColorized]);
    setMasks([]);
    canvas.renderAll();
    
    // Save a snapshot of the canvas after applying color
    setHistory(prev => [...prev, canvas.toJSON()]);

  }, [applyColorTrigger]);

  // This hook performs the undo action
  useEffect(() => {
    if (undoTrigger === 0) return;
    
    if (history.length > 1) {
      const canvas = fabricCanvasRef.current;
      // Get the state before the last one
      const prevState = history[history.length - 2];
      
      // Update the history state by removing the last entry
      setHistory(prev => prev.slice(0, -1));

      // Load the previous state onto the canvas
      canvas.loadFromJSON(prevState, () => {
        canvas.renderAll();
        // A full state restoration would require re-populating our React state arrays
        // from the canvas objects, but for now, this correctly reverts the visual state.
      });
    }
  }, [undoTrigger]);

  // This hook handles toggling mask visibility
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    // We get all objects from the canvas itself to ensure this works after an Undo
    canvas.getObjects().forEach(obj => {
      if (obj.type !== 'image') { // Don't hide the main background image
        obj.set('visible', areMasksVisible);
      }
    });
    canvas.renderAll();
  }, [areMasksVisible]);

  // This hook handles downloading the image
  useEffect(() => {
    if (downloadTrigger === 0) return;
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;
    const dataURL = canvas.toDataURL({ format: 'png', quality: 1.0 });
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = 'painted-house.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [downloadTrigger]);

  const drawMask = (maskData) => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;
    const newMask = new fabric.Polygon(maskData, {
      fill: 'rgba(68, 196, 128, 0.5)',
      stroke: '#44c480',
      strokeWidth: 2,
      selectable: false,
      evented: false,
      visible: areMasksVisible,
    });
    canvas.add(newMask);
    setMasks(prevMasks => [...prevMasks, newMask]);
  };
  
  const clearMasks = () => {
    const canvas = fabricCanvasRef.current;
    if (canvas) {
      masks.forEach(mask => canvas.remove(mask));
    }
    setMasks([]);
  };

  useEffect(() => {
    if (imageUrl && canvasRef.current) {
      setMasks([]);
      setColorizedObjects([]);
      
      const canvas = new fabric.Canvas(canvasRef.current, { backgroundColor: 'black' });
      fabricCanvasRef.current = canvas;
      
      canvas.on('mouse:down', async (options) => {
        if (!options.target || options.target.type !== 'image') {
          return;
        }
        if (!options.e.shiftKey) {
          clearMasks();
        }
        const maskData = await getMaskForPoint(options.pointer);
        drawMask(maskData);
      });

      fabric.Image.fromURL(imageUrl, (img) => {
        const canvasWidth = canvas.getWidth();
        const canvasHeight = canvas.getHeight();
        const scale = Math.min(canvasWidth / img.width, canvasHeight / img.height);
        
        img.set({
          scaleX: scale,
          scaleY: scale,
          left: (canvasWidth - img.width * scale) / 2,
          top: (canvasHeight - img.height * scale) / 2,
          selectable: false
        });
        
        canvas.add(img);
        img.sendToBack();
        canvas.renderAll();
        
        // Save the very first state of the canvas (just the image)
        setHistory([canvas.toJSON()]);
      });

      return () => {
        if (fabricCanvasRef.current) {
          fabricCanvasRef.current.dispose();
          fabricCanvasRef.current = null;
        }
      };
    }
  }, [imageUrl]);

  return (
    <div id="canvas-display">
      <div id="canvas-container">
        {!imageUrl ? (
          <ImageUploader setImageUrl={setImageUrl} />
        ) : (
          <canvas ref={canvasRef} />
        )}
      </div>
    </div>
  );
}