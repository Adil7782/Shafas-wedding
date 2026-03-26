"use client";

import { useState, useRef, use } from "react";
import { upload } from "@vercel/blob/client";
import { savePhoto } from "../../actions";
import { useRouter } from "next/navigation";
import { UploadCloud, X, Camera } from "lucide-react";

export default function UploadPage({ params }: { params: Promise<{ guestId: string }> }) {
  const router = useRouter();
  const { guestId } = use(params);
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const newFiles = [...files, ...selectedFiles].slice(0, 10);
      setFiles(newFiles);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setIsUploading(true);
    let completed = 0;

    try {
      for (const file of files) {
        const blob = await upload(file.name, file, {
          access: 'public',
          handleUploadUrl: '/api/upload',
        });
        
        await savePhoto(blob.url, guestId);
        completed++;
        setProgress(Math.round((completed / files.length) * 100));
      }
      
      router.push('/success');
    } catch (error) {
      console.error("Upload failed", error);
      alert("Failed to upload some photos. Please try again.");
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col py-6 min-h-[85vh]">
      <h1 className="text-3xl font-serif mb-2 text-stone-800 tracking-tight">Share Photos</h1>
      <p className="text-stone-600 mb-8 leading-relaxed">Select up to 10 beautiful moments to share with us.</p>

      <div 
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-stone-300 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-stone-50 transition-colors mb-6 text-center shadow-sm"
      >
        <UploadCloud className="w-12 h-12 text-stone-400 mb-4" />
        <p className="text-stone-700 font-medium text-lg">Tap to select photos</p>
        <p className="text-stone-500 text-sm mt-1">Maximum 10 files allowed</p>
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFileChange}
          disabled={isUploading}
        />
      </div>

      {files.length > 0 && (
        <div className="mb-6 grid grid-cols-2 gap-3">
          {files.map((file, idx) => (
            <div key={idx} className="relative aspect-square rounded-xl bg-stone-100 border border-stone-200 overflow-hidden flex items-center justify-center shadow-sm">
              <Camera className="w-8 h-8 text-stone-300 absolute" />
              <img 
                src={URL.createObjectURL(file)} 
                alt="preview" 
                className="object-cover w-full h-full z-10" 
                onLoad={(e) => URL.revokeObjectURL((e.target as HTMLImageElement).src)} 
              />
              <button 
                onClick={(e) => { e.stopPropagation(); removeFile(idx); }}
                className="absolute top-2 right-2 z-20 bg-white/90 rounded-full p-1.5 shadow-sm hover:bg-white transition-colors"
                disabled={isUploading}
              >
                <X className="w-4 h-4 text-stone-700" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto pt-6">
        {isUploading ? (
           <div className="w-full bg-stone-50 p-5 rounded-2xl border border-stone-100">
             <div className="flex justify-between text-sm mb-3 font-medium text-stone-700">
               <span>Uploading to album...</span>
               <span>{progress}%</span>
             </div>
             <div className="w-full bg-stone-200 rounded-full h-2.5 overflow-hidden">
               <div className="bg-stone-800 h-2.5 rounded-full transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
             </div>
           </div>
        ) : (
          <button 
            onClick={handleUpload}
            disabled={files.length === 0}
            className="w-full bg-stone-800 text-white p-4 rounded-xl text-lg font-medium hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-[0.98]"
          >
            Upload {files.length > 0 ? `${files.length} Photo${files.length > 1 ? 's' : ''}` : 'Photos'}
          </button>
        )}
      </div>
    </div>
  );
}
