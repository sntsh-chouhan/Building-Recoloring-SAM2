import ImageUploader from './ImageUploader';

export default function CanvasDisplay() {
  const imageIsUploaded = false;

  return (
    <div id="canvas-display">
      <div id="canvas-container">
        {!imageIsUploaded && <ImageUploader />}
        {/* The actual canvas will go here later */}
      </div>
    </div>
  );
}