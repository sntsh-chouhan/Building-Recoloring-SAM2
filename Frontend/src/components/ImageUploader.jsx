import { UploadCloud } from 'lucide-react';

export default function ImageUploader() {
  return (
    <div id="image-uploader">
      <UploadCloud size={48} />
      <h2>Upload an Image</h2>
      <p>Drag & drop or click to select a file</p>
    </div>
  );
}