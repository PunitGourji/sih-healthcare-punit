import React, { useRef, useEffect, useState } from 'react';

// Minimal WebRTC P2P stub — requires a signaling server for a real call.
const VideoCall: React.FC = () => {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const remoteRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    return () => {
      // cleanup streams
      if (localRef.current && localRef.current.srcObject) {
        (localRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const startLocal = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (localRef.current) localRef.current.srcObject = stream;
      setStarted(true);
    } catch (err) {
      console.error('getUserMedia failed', err);
      alert('Camera/microphone access required');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h3 className="font-medium">Local</h3>
        <video className="w-full bg-black" ref={localRef} autoPlay playsInline muted />
        {!started && (
          <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded" onClick={startLocal}>Start Camera</button>
        )}
      </div>
      <div>
        <h3 className="font-medium">Remote (placeholder)</h3>
        <video className="w-full bg-black" ref={remoteRef} autoPlay playsInline />
        <p className="text-sm text-gray-500 mt-2">Remote video requires signaling server — this is a client stub.</p>
      </div>
    </div>
  );
};

export default VideoCall;