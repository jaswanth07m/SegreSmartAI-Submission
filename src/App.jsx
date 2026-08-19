import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Info,
  Lightbulb,
  Loader2,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WASTE_SEGREGATOR_SYSTEM_PROMPT } from './agentPrompt';

const injectStyles = () => {
  if (
    typeof document === 'undefined' ||
    document.getElementById('wasteai-styles')
  )
    return;

  const style = document.createElement('style');
  style.id = 'wasteai-styles';
  style.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
    .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }

    @keyframes scan {
      0% { top: 0%; opacity: 0.8; }
      50% { top: 100%; opacity: 0.8; }
      100% { top: 0%; opacity: 0.8; }
    }

    .animate-scan { animation: scan 2.5s ease-in-out infinite; }
  `;
  document.head.appendChild(style);
};

export default function App() {
  useEffect(() => {
    injectStyles();
  }, []);

  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [result, setResult] = useState(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const cameraRequestRef = useRef(0);
  const streamRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const GEMINI_API_KEY =
    import.meta.env.VITE_GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE';

  const categoryColor = result?.color || '#14b8a6';
  const tips = Array.isArray(result?.tips) ? result.tips : [];

  // ✅ CAMERA (FIXED)
  const stopCamera = useCallback(() => {
    cameraRequestRef.current += 1;

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }

    setStream(null);
    setIsCameraReady(false);
  }, []);

  const initCamera = useCallback(async () => {
    const requestId = cameraRequestRef.current + 1;
    cameraRequestRef.current = requestId;

    setError(null);
    setIsCameraReady(false);

    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          track.stop();
        });
        streamRef.current = null;
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });

      if (requestId !== cameraRequestRef.current) {
        mediaStream.getTracks().forEach((track) => {
          track.stop();
        });
        return;
      }

      streamRef.current = mediaStream;
      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play();
      }
    } catch (err) {
      console.error('Camera error:', err);
      setError(
        'Unable to access camera. Please allow permissions and use HTTPS.',
      );
    }
  }, []);

  // ✅ FIXED USEFFECT (NO CASCADING LOOP)
  useEffect(() => {
    let mounted = true;

    const start = async () => {
      if (mounted) {
        await initCamera();
      }
    };

    start();

    return () => {
      mounted = false;
      stopCamera();
    };
  }, [initCamera, stopCamera]);

  // ================= SCAN =================
  const handleScan = async () => {
    if (!videoRef.current || !canvasRef.current || loading || !isCameraReady)
      return;

    setLoading(true);
    setError(null);

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const base64 = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];

      await analyzeImage(base64);
    } catch (err) {
      console.error(err);
      setError('Failed to process image frame.');
      setLoading(false);
    }
  };

  // ================= GEMINI =================
  const analyzeImage = async (base64Data) => {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
      setError('Missing Gemini API Key in .env file');
      setLoading(false);
      return;
    }

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: WASTE_SEGREGATOR_SYSTEM_PROMPT },
                {
                  inlineData: {
                    mimeType: 'image/jpeg',
                    data: base64Data,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Gemini API error');
      }

      const data = await response.json();
      const text = data.candidates[0].content.parts[0].text;

      setResult(JSON.parse(text));
      setIsSheetOpen(true);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err?.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  // ================= UI =================
  return (
    <div className="relative w-full h-screen bg-neutral-950 text-white flex flex-col font-display">
      {/* HEADER */}
      <header className="absolute top-0 w-full p-6 z-20 flex justify-between">
        <h1 className="text-2xl font-bold text-emerald-400">WasteAI</h1>
      </header>

      {/* CAMERA */}
      <div className="flex-1 relative">
        {error ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6">
            <AlertTriangle className="text-red-400 mb-3" />
            <p>{error}</p>
            <button
              type="button"
              onClick={initCamera}
              className="mt-4 px-4 py-2 bg-gray-800 rounded"
            >
              Retry
            </button>
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            onLoadedMetadata={() => setIsCameraReady(true)}
            onCanPlay={() => setIsCameraReady(true)}
            className="w-full h-full object-cover"
          />
        )}

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Loader2 className="animate-spin text-emerald-400" />
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* SCAN BUTTON */}
      {!error && (
        <div className="absolute bottom-6 w-full flex justify-center">
          <button
            type="button"
            onClick={handleScan}
            disabled={loading || !stream || !isCameraReady}
            className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center"
            aria-label="Scan waste item"
          >
            {loading || !isCameraReady ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Camera />
            )}
          </button>
        </div>
      )}

      {/* RESULT */}
      {isSheetOpen && result && (
        <div className="absolute bottom-0 w-full max-h-[72vh] overflow-y-auto bg-neutral-950/95 border-t border-white/10 p-5 rounded-t-3xl shadow-2xl backdrop-blur">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                Scan Result
              </p>
              <h2 className="mt-1 text-2xl font-extrabold capitalize">
                {result.item || 'Waste item'}
              </h2>
            </div>

            <div
              className="shrink-0 rounded-full px-3 py-1 text-sm font-bold text-white"
              style={{ backgroundColor: categoryColor }}
            >
              {result.category || 'Waste'}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <section className="rounded-lg bg-white/[0.06] p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                <CheckCircle2 size={18} />
                <span>How to dispose</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-neutral-100">
                {result.disposal || 'Dispose according to local GHMC guidance.'}
              </p>
            </section>

            {tips.length > 0 && (
              <section className="rounded-lg bg-white/[0.06] p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-yellow-300">
                  <Lightbulb size={18} />
                  <span>Tips</span>
                </div>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-neutral-100">
                  {tips.map((tip) => (
                    <li key={tip} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-300" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="rounded-lg bg-white/[0.06] p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-sky-300">
                <MapPin size={18} />
                <span>GHMC note</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-neutral-100">
                {result.ghmc_note ||
                  'Follow GHMC wet, dry, hazardous, recyclable, and e-waste segregation guidance.'}
              </p>
            </section>

            {result.color && (
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <Info size={14} />
                <span>Category color: {result.color}</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsSheetOpen(false);
              setResult(null);
              initCamera();
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3 font-bold text-black"
          >
            <RotateCcw size={18} />
            Scan Again
          </button>
        </div>
      )}
    </div>
  );
}
