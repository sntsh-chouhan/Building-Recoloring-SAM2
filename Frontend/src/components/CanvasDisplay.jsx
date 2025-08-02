import { useRef, useEffect } from 'react';
import { fabric } from 'fabric';
import ImageUploader from './ImageUploader';

export default function CanvasDisplay({ imageUrl, setImageUrl }) {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);

  useEffect(() => {
    if (imageUrl && canvasRef.current) {
      const canvas = new fabric.Canvas(canvasRef.current, {
        backgroundColor: 'black',
      });
      fabricCanvasRef.current = canvas;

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
          evented: false,
        });
        
        canvas.add(img);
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