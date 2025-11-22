import { useRef, useState, useEffect } from 'react';
import { Camera, SwitchCamera, X } from 'lucide-react';

interface ScanBarcodeProps {
    onCapture?: (imageDataUrl: string) => void;
    onClose?: () => void;
}

export default function ScanBarcode({ onCapture, onClose }: ScanBarcodeProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [error, setError] = useState<string>('');

    const startCamera = async () => {
        try {
            setError('');

            // Stop existing stream if any
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }

            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: facingMode,
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                }
            });

            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
                setStream(mediaStream);
                setIsCameraActive(true);
            }
        } catch (err) {
            console.error('Error accessing camera:', err);
            setError('Failed to access camera. Please ensure camera permissions are granted.');
            setIsCameraActive(false);
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
            setIsCameraActive(false);
        }
    };

    const toggleCamera = () => {
        setFacingMode(prevMode => prevMode === 'user' ? 'environment' : 'user');
    };

    const captureImage = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');

            if (context) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                const imageDataUrl = canvas.toDataURL('image/png');

                if (onCapture) {
                    onCapture(imageDataUrl);
                }

                stopCamera();
            }
        }
    };

    const handleClose = () => {
        stopCamera();
        if (onClose) {
            onClose();
        }
    };

    useEffect(() => {
        if (isCameraActive) {
            startCamera();
        }
    }, [facingMode]);

    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, []);

    return (
        <div className="flex flex-col items-center gap-4 p-4">
            <div className="relative w-full max-w-2xl bg-black rounded-lg overflow-hidden">
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-auto"
                    style={{ display: isCameraActive ? 'block' : 'none' }}
                />

                {!isCameraActive && (
                    <div className="flex items-center justify-center h-64 bg-gray-100">
                        <p className="text-gray-500">Camera is not active</p>
                    </div>
                )}

                {isCameraActive && (
                    <button
                        onClick={handleClose}
                        className="absolute top-2 right-2 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition"
                        aria-label="Close camera"
                    >
                        <X size={24} />
                    </button>
                )}
            </div>

            <canvas ref={canvasRef} className="hidden" />

            {error && (
                <div className="text-red-500 text-sm p-2 bg-red-50 rounded">
                    {error}
                </div>
            )}

            <div className="flex gap-2">
                {!isCameraActive ? (
                    <button
                        onClick={startCamera}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                        <Camera size={20} />
                        Open Camera
                    </button>
                ) : (
                    <>
                        <button
                            onClick={toggleCamera}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                            aria-label="Toggle camera"
                        >
                            <SwitchCamera size={20} />
                            Switch Camera
                        </button>
                        <button
                            onClick={captureImage}
                            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                        >
                            <Camera size={20} />
                            Capture Photo
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
