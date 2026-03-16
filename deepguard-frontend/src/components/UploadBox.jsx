import { useState } from "react";

export default function UploadBox({ handleFile }) {

const [drag, setDrag] = useState(false);

const handleDrop = (e) => {
e.preventDefault();
const file = e.dataTransfer.files[0];
handleFile(file);
setDrag(false);
};

return (

<div
  className={`upload-card ${drag ? "drag-active" : ""}`}
  onDragOver={(e) => {
    e.preventDefault();
    setDrag(true);
  }}
  onDragLeave={() => setDrag(false)}
  onDrop={handleDrop}
>

  <p className="upload-title">Drag & Drop Image or Video</p>

  <input
    type="file"
    onChange={(e)=>handleFile(e.target.files[0])}
  />

  <p className="upload-sub">
    PNG • JPG • MP4 supported
  </p>

</div>


);
}
