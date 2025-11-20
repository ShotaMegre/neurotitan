import React, { useEffect, useRef, useState } from 'react';
import { HologramCard, NeonButton } from '../ui/CyberComponents';
import { Camera, CameraOff } from 'lucide-react';

export const HemisphericSync: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [permission, setPermission] = useState<boolean | null>(null);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (isActive) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if (videoRef.current) videoRef.current.srcObject = stream;
          setPermission(true);
        })
        .catch(() => setPermission(false));
    } else {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    }
    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, [isActive]);

  // Metronome effect
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setBeat(b => (b + 1) % 2);
    }, 1000); // 60 BPM start
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <HologramCard title="Protocol: Hemispheric Sync">
      <div className="relative aspect-video bg-black rounded overflow-hidden border border-slate-800">
        {permission === false ? (
            <div className="absolute inset-0 flex items-center justify-center text-red-500">
                Camera Access Denied. Manual Mirror Required.
            </div>
        ) : (
            <video ref={videoRef} autoPlay muted className="w-full h-full object-cover opacity-50 grayscale" />
        )}
        
        {/* Guides */}
        {isActive && (
            <div className="absolute inset-0 flex justify-around items-center pointer-events-none">
                <div className={`transition-transform duration-200 ${beat === 0 ? 'scale-125 text-cyan-400' : 'scale-100 text-slate-600'}`}>
                    <div className="text-6xl font-bold">L: 👌</div>
                    <div className="text-center text-xs mt-2">OK Sign</div>
                </div>
                <div className={`transition-transform duration-200 ${beat === 1 ? 'scale-125 text-cyan-400' : 'scale-100 text-slate-600'}`}>
                    <div className="text-6xl font-bold">R: ✌️</div>
                     <div className="text-center text-xs mt-2">Peace Sign</div>
                </div>
            </div>
        )}

        {!isActive && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
                <NeonButton onClick={() => setIsActive(true)}>
                    <span className="flex gap-2 items-center"><Camera size={18}/> Initialize Visual Link</span>
                </NeonButton>
            </div>
        )}
      </div>
      <div className="mt-4 text-center text-slate-400 text-sm">
        Switch hand signs on the beat. Left hand becomes Right hand gesture.
      </div>
    </HologramCard>
  );
};
