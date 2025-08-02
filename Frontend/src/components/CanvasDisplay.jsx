import { useRef, useEffect, useState } from 'react';
import { fabric } from 'fabric';
import ImageUploader from './ImageUploader';
import { getMaskForPoint } from '../services/mockSamService';

export default function CanvasDisplay({ 
  imageUrl, 
  setImageUrl, 
  selectedColor, 
  applyColorTrigger, 
  downloadTrigger 
}) {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const [masks, setMasks] = useState([]);
  // We'll add state to keep track of our final colored objects
  const [colorizedObjects, setColorizedObjects] = useState([]);

  // This hook now uses a simpler, more direct method to apply color.
  useEffect(() => {
    if (applyColorTrigger === 0) return;

    const canvas = fabricCanvasRef.current;
    if (!canvas || masks.length === 0) return;

    // Go through each green mask and change its color
    const newColorized = masks.map(mask => {
      mask.set({
        fill: selectedColor, // Apply the selected color
        stroke: 'transparent', // Remove the border
      });
      return mask;
    });

    // Add these newly colored masks to our final collection
    setColorizedObjects(prev => [...prev, ...newColorized]);
    
    // Clear the temporary green selection masks
    setMasks([]);

    canvas.renderAll();

  }, [applyColorTrigger]);

  // This hook for downloading remains the same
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
      // Clear everything from previous images
      setMasks([]);
      setColorizedObjects([]);

      const canvas = new fabric.Canvas(canvasRef.current, {
        backgroundColor: 'black',
      });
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
          selectable: false,
        });
        
        canvas.add(img);
        img.sendToBack();
        canvas.renderAll();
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