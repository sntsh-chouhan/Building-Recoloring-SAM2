import { useRef } from 'react';
import { UploadCloud } from 'lucide-react';

export default function ImageUploader({ setImageUrl }) {
  const inputRef = useRef(null);

  const handleDivClick = () => {
    inputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Create a URL that Fabric.js can use to load the image
      setImageUrl(URL.createObjectURL(file));
    }
  };

  return (
    <div id="image-uploader" onClick={handleDivClick}>
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
        accept="image/png, image/jpeg"
      />
      <UploadCloud size={48} />
      <h2>Upload an Image</h2>
      <p>Drag & drop or click to select a file</p>
    </div>
  );
}