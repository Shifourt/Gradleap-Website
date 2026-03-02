import React, { useState } from 'react';
import Cropper from 'react-easy-crop';
import { X, Check, Loader2 } from 'lucide-react';
import { getCroppedImg } from '../../utils/imageUtils'; // ✅ Standard import is safer

interface ImageCropperProps {
  image: string;
  aspect: number;
  onCropComplete: (croppedFile: File, previewUrl: string) => void;
  onCancel: () => void;
}

const ImageCropper: React.FC<ImageCropperProps> = ({ image, aspect, onCropComplete, onCancel }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const handleDone = async () => {
    try {
      setIsProcessing(true);
      console.log("✂️ Starting crop for pixels:", croppedAreaPixels);
      
      const croppedFile = await getCroppedImg(image, croppedAreaPixels);
      const previewUrl = URL.createObjectURL(croppedFile);
      
      console.log("✅ Crop successful:", previewUrl);
      onCropComplete(croppedFile, previewUrl);
    } catch (error) {
      console.error("❌ Crop failed:", error);
      alert("Could not crop image. This is likely a CORS issue with the server.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950 flex flex-col">
      <div className="p-4 flex justify-between items-center bg-slate-900 border-b border-slate-800">
        <button onClick={onCancel} className="text-white flex items-center gap-2 text-xs font-black uppercase">
          <X size={18} /> Cancel
        </button>
        <h3 className="text-white text-[10px] font-black uppercase tracking-widest">Adjust Image</h3>
        <button 
          onClick={handleDone} 
          disabled={isProcessing}
          className="bg-primary text-white px-6 py-2 rounded-full text-xs font-black uppercase flex items-center gap-2 disabled:opacity-50"
        >
          {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
          {isProcessing ? "Processing..." : "Done"}
        </button>
      </div>

      <div className="relative flex-1 bg-slate-950">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          onCropChange={setCrop}
          onCropComplete={(_, pixels) => setCroppedAreaPixels(pixels)}
          onZoomChange={setZoom}
        />
      </div>

      <div className="p-8 bg-slate-900 flex flex-col items-center gap-4">
        <input
          type="range"
          value={zoom}
          min={1}
          max={3}
          step={0.1}
          onChange={(e) => setZoom(Number(e.target.value))}
          className="w-full max-w-xs accent-primary"
        />
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Slide to Zoom</span>
      </div>
    </div>
  );
};

export default ImageCropper;