import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, Camera, MessageSquare, Brain, Loader2, Languages, CheckCircle } from 'lucide-react';
import { EmotionDetector as ED } from '../../utils/emotionDetector';
import { TextProcessor } from '../../utils/textProcessor';
import { EmotionPrediction, FusedEmotion, EmotionType } from '../../types';
import toast from 'react-hot-toast';
import { useLanguage } from '../../contexts/LanguageContext';

interface EmotionDetectorProps {
  onEmotionDetected: (emotion: FusedEmotion) => void;
}

const EMOTION_COLORS: Record<EmotionType, string> = {
  happy: 'text-yellow-400 bg-yellow-500/20',
  sad: 'text-blue-400 bg-blue-500/20',
  angry: 'text-red-400 bg-red-500/20',
  stressed: 'text-orange-400 bg-orange-500/20',
  excited: 'text-pink-400 bg-pink-500/20',
  neutral: 'text-gray-400 bg-gray-500/20',
  fear: 'text-purple-400 bg-purple-500/20',
  surprise: 'text-pink-400 bg-pink-500/20',
  disgust: 'text-lime-400 bg-lime-500/20',
  love: 'text-rose-400 bg-rose-500/20',
  jealousy: 'text-emerald-400 bg-emerald-500/20',
  guilt: 'text-indigo-400 bg-indigo-500/20',
  shame: 'text-violet-400 bg-violet-500/20',
  pride: 'text-amber-400 bg-amber-500/20',
  gratitude: 'text-teal-400 bg-teal-500/20',
  hope: 'text-cyan-400 bg-cyan-500/20',
  disappointment: 'text-slate-400 bg-slate-500/20',
  relief: 'text-sky-400 bg-sky-500/20',
  nostalgia: 'text-fuchsia-400 bg-fuchsia-500/20',
  loneliness: 'text-stone-400 bg-stone-500/20',
  confusion: 'text-zinc-400 bg-zinc-500/20',
  curiosity: 'text-lime-400 bg-lime-500/20',
  boredom: 'text-neutral-400 bg-neutral-500/20',
  contentment: 'text-emerald-400 bg-emerald-500/20',
  frustration: 'text-red-500 bg-red-600/20',
  embarrassment: 'text-pink-500 bg-pink-600/20',
  envy: 'text-green-500 bg-green-600/20',
  sympathy: 'text-blue-500 bg-blue-600/20',
  empathy: 'text-indigo-500 bg-indigo-600/20',
  compassion: 'text-purple-500 bg-purple-600/20'
};

const EMOTION_EMOJIS: Record<EmotionType, string> = {
  happy: '😀',
  sad: '😔',
  angry: '😡',
  stressed: '😣',
  excited: '🤩',
  neutral: '😐',
  fear: '😨',
  surprise: '😲',
  disgust: '🤢',
  love: '😍',
  jealousy: '😤',
  guilt: '😔',
  shame: '😳',
  pride: '😌',
  gratitude: '🙏',
  hope: '🌟',
  disappointment: '😞',
  relief: '😌',
  nostalgia: '😌',
  loneliness: '😔',
  confusion: '😕',
  curiosity: '🤔',
  boredom: '😴',
  contentment: '😊',
  frustration: '😤',
  embarrassment: '😳',
  envy: '😒',
  sympathy: '😢',
  empathy: '💙',
  compassion: '❤️'
};

export default function EmotionDetector({ onEmotionDetected }: EmotionDetectorProps) {
  const [textInput, setTextInput] = useState('');
  const [processedText, setProcessedText] = useState<any>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [predictions, setPredictions] = useState<EmotionPrediction[]>([]);
  const [fusedEmotion, setFusedEmotion] = useState<FusedEmotion | null>(null);
  const [isRealtimeActive, setIsRealtimeActive] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);
  const [debugInfo, setDebugInfo] = useState<string>('');
  const { t } = useLanguage();

  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const realtimeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup effect
  useEffect(() => {
    // Global error handler for chrome-error issues
    const handleGlobalError = (event: ErrorEvent) => {
      if (event.message && event.message.includes('chrome-error://')) {
        console.warn('Chrome error detected, this is usually harmless:', event.message);
        event.preventDefault();
        return false;
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (event.reason && event.reason.toString().includes('chrome-error://')) {
        console.warn('Chrome error in promise, this is usually harmless:', event.reason);
        event.preventDefault();
        return false;
      }
    };

    window.addEventListener('error', handleGlobalError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      // Cleanup camera stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      // Cleanup realtime interval
      if (realtimeIntervalRef.current) {
        clearInterval(realtimeIntervalRef.current);
      }
      // Disconnect from backend
      ED.disconnectRealtime();
      // Remove error handlers
      window.removeEventListener('error', handleGlobalError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  const handleTextAnalysis = async () => {
    if (!textInput.trim()) {
      toast.error(t('enterText'));
      return;
    }

    setIsAnalyzing(true);
    try {
      // Process text for translation and normalization
      const processed = TextProcessor.processText(textInput);
      setProcessedText(processed);
      
      const textPrediction = await ED.detectFromText(textInput);
      const newPredictions = [textPrediction];
      setPredictions(newPredictions);
      
      const fused = ED.fuseEmotions(newPredictions);
      setFusedEmotion(fused);
      onEmotionDetected(fused);
      
      toast.success(t('textAnalyzed'));
    } catch (error) {
      toast.error(t('failedAnalyzeText'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Initialize speech recognition
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        toast.error('Speech recognition not supported in this browser');
        return;
      }
      
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      
      recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setVoiceText(finalTranscript);
        }
      };
      
      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        toast.error('Speech recognition error: ' + event.error);
      };
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      streamRef.current = stream;

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        recognition.stop();
        const audioBlob = new Blob(chunks, { type: 'audio/wav' });
        setIsAnalyzing(true);
        
        try {
          // Use both audio analysis and transcribed text for emotion detection
          const [audioPrediction, textPrediction] = await Promise.all([
            ED.detectFromVoice(audioBlob),
            ED.detectFromText(voiceText || 'neutral speech detected')
          ]);
          
          // Combine both predictions
          const voicePrediction = ED.fuseEmotions([audioPrediction, textPrediction]);
          voicePrediction.modality = 'voice';
          
          const newPredictions = [...predictions, voicePrediction];
          setPredictions(newPredictions);
          
          const fused = ED.fuseEmotions(newPredictions);
          setFusedEmotion(fused);
          onEmotionDetected(fused);
          
          toast.success(`Voice analyzed: ${voicePrediction.emotion} (${(voicePrediction.confidence * 100).toFixed(1)}%)`);
        } catch (error) {
          console.error('Voice analysis error:', error);
          toast.error(t('failedAnalyzeVoice'));
        } finally {
          setIsAnalyzing(false);
        }

        // Clean up
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      };

      mediaRecorder.start();
      recognition.start();
      setIsRecording(true);
      toast.success(t('recordingStarted'));
    } catch (error) {
      toast.error(t('failedAccessMicrophone'));
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      toast.success(t('recordingStopped'));
    }
  };

  const toggleCamera = async () => {
    if (isCameraActive) {
      // Stop camera
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      setIsCameraActive(false);
      stopRealtimeDetection();
      setDebugInfo('');
    } else {
      // Start camera
      try {
        // Check if getUserMedia is supported
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          toast.error('Camera not supported in this browser. Please use Chrome, Firefox, or Edge.');
          return;
        }

        // Check if we're on HTTPS or localhost
        if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
          console.warn('Camera may require HTTPS or localhost for proper access');
          // Don't return, just warn - some browsers allow camera on HTTP
        }

        setDebugInfo('Requesting camera access...');
        
        // Try different camera constraints to avoid chrome-error issues
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
              width: { ideal: 640, min: 320 },
              height: { ideal: 480, min: 240 },
              facingMode: 'user',
              frameRate: { ideal: 30, max: 60 }
            },
            audio: false
          });
        } catch (firstError) {
          console.warn('First camera attempt failed, trying basic constraints:', firstError);
          try {
            // Try with basic constraints
            stream = await navigator.mediaDevices.getUserMedia({ 
              video: { 
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user'
              },
              audio: false
            });
          } catch (secondError) {
            console.warn('Second camera attempt failed, trying minimal constraints:', secondError);
            // Try with minimal constraints
            stream = await navigator.mediaDevices.getUserMedia({ 
              video: true,
              audio: false
            });
          }
        }
        
        streamRef.current = stream;
        setDebugInfo(`Camera stream obtained: ${stream.getVideoTracks().length} video track(s)`);
        
        if (videoRef.current) {
          // Clear any existing error states
          videoRef.current.onerror = null;
          videoRef.current.onloadstart = null;
          
          // Set up error handlers before setting srcObject
          videoRef.current.onerror = (e) => {
            console.error('Video element error:', e);
            setDebugInfo(`Video error: ${e.type || 'Unknown error'}`);
            toast.error('Video display error. Camera may still be working.');
          };
          
          videoRef.current.onloadstart = () => {
            console.log('Video loading started');
            setDebugInfo('Video loading...');
          };
          
          videoRef.current.onloadedmetadata = () => {
            console.log('Video metadata loaded');
            setDebugInfo('Video metadata loaded, starting playback...');
            
            if (videoRef.current) {
              videoRef.current.play().then(() => {
                console.log('Video started playing');
                setDebugInfo(`Camera active: ${stream.getVideoTracks().length} video track(s), ready: ${videoRef.current?.readyState}`);
              }).catch(err => {
                console.error('Video play error:', err);
                setDebugInfo(`Playback error: ${err.message}`);
                toast.error('Video playback failed. Camera may still be working.');
              });
            }
          };
          
          videoRef.current.oncanplay = () => {
            console.log('Video can play');
            setDebugInfo('Video ready to play');
          };
          
          // Set the stream
          videoRef.current.srcObject = stream;
        }
        
        setIsCameraActive(true);
        toast.success('Camera activated successfully!');
      } catch (error) {
        console.error('Camera error:', error);
        let errorMessage = 'Failed to access camera';
        
        if (error.name === 'NotAllowedError') {
          errorMessage = 'Camera permission denied. Please click "Allow" when prompted and refresh the page.';
        } else if (error.name === 'NotFoundError') {
          errorMessage = 'No camera found. Please connect a camera and try again.';
        } else if (error.name === 'NotReadableError') {
          errorMessage = 'Camera is already in use by another application. Please close other apps using the camera.';
        } else if (error.name === 'OverconstrainedError') {
          errorMessage = 'Camera constraints not supported. Trying with basic settings...';
          // Try with basic constraints
          try {
            const basicStream = await navigator.mediaDevices.getUserMedia({ video: true });
            streamRef.current = basicStream;
            if (videoRef.current) {
              videoRef.current.srcObject = basicStream;
              videoRef.current.onloadedmetadata = () => videoRef.current?.play();
            }
            setIsCameraActive(true);
            toast.success('Camera activated with basic settings!');
            return;
          } catch (basicError) {
            console.error('Basic camera error:', basicError);
            errorMessage = 'Camera not available with any settings.';
          }
        }
        
        setDebugInfo(`Camera error: ${errorMessage}`);
        toast.error(errorMessage);
      }
    }
  };

  const captureFacialEmotion = async () => {
    if (!videoRef.current || !isCameraActive) {
      toast.error(t('activateCameraFirst'));
      return;
    }

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);
    
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    
    setIsAnalyzing(true);
    try {
      // Use real backend for facial emotion detection
      const facialPrediction = await ED.detectFromFacial(imageData);
      const newPredictions = [...predictions, facialPrediction];
      setPredictions(newPredictions);
      
      const fused = ED.fuseEmotions(newPredictions);
      setFusedEmotion(fused);
      onEmotionDetected(fused);
      
      toast.success(t('facialAnalyzed'));
    } catch (error) {
      toast.error(t('failedAnalyzeFacial'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Real-time emotion detection
  const startRealtimeDetection = async () => {
    if (!isCameraActive) {
      toast.error(t('activateCameraFirst'));
      return;
    }

    try {
      // Check backend health
      const isHealthy = await ED.isBackendHealthy();
      if (!isHealthy) {
        toast.error('Backend service is not available');
        return;
      }

      // Connect to real-time service
      await ED.connectRealtime();
      setBackendConnected(true);
      setIsRealtimeActive(true);

      // Start capturing frames every 2 seconds
      realtimeIntervalRef.current = setInterval(async () => {
        if (videoRef.current && isRealtimeActive && videoRef.current.readyState >= 2) {
          try {
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d')!;
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            context.drawImage(videoRef.current, 0, 0);
            
            const base64Image = canvas.toDataURL('image/jpeg', 0.8);
            const realtimePrediction = await ED.detectFromFrameRealtime(base64Image);
            
            // Update predictions with real-time data
            setPredictions(prevPredictions => {
              const newPredictions = [...prevPredictions, realtimePrediction];
              const fused = ED.fuseEmotions(newPredictions);
              setFusedEmotion(fused);
              onEmotionDetected(fused);
              return newPredictions;
            });
          } catch (error) {
            console.error('Real-time detection error:', error);
          }
        }
      }, 2000);

      toast.success('Real-time emotion detection started');
    } catch (error) {
      toast.error('Failed to start real-time detection');
      console.error('Real-time detection error:', error);
    }
  };

  const stopRealtimeDetection = () => {
    if (realtimeIntervalRef.current) {
      clearInterval(realtimeIntervalRef.current);
      realtimeIntervalRef.current = null;
    }
    setIsRealtimeActive(false);
    ED.disconnectRealtime();
    setBackendConnected(false);
    toast.success('Real-time emotion detection stopped');
  };

  const resetAnalysis = () => {
    setPredictions([]);
    setFusedEmotion(null);
    setTextInput('');
    setProcessedText(null);
    setVoiceText('');
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
    setIsRecording(false);
    stopRealtimeDetection();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <Brain className="h-6 w-6 text-blue-400" />
        <h2 className="text-xl font-semibold text-white">{t('emotionDetection')}</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input Methods */}
        <div className="space-y-4">
          {/* Text Input */}
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-lg p-4 border border-green-400/20">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="h-5 w-5 text-green-400" />
              <h3 className="font-medium text-white">{t('textAnalysis')}</h3>
              <Languages className="h-4 w-4 text-yellow-400" />
            </div>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Type in English or Kannada... / ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ..."
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
              rows={3}
            />
            
            {/* Text Processing Results */}
            {processedText && (
              <div className="mt-3 space-y-2">
                {processedText.hasTranslation && (
                  <div className="p-2 bg-blue-500/20 rounded border border-blue-400/30">
                    <div className="flex items-center gap-2 mb-1">
                      <Languages className="h-3 w-3 text-blue-400" />
                      <span className="text-xs text-blue-300 font-medium">Translation</span>
                    </div>
                    <p className="text-sm text-white">{processedText.translated}</p>
                  </div>
                )}
                
                {processedText.corrections.length > 0 && (
                  <div className="p-2 bg-yellow-500/20 rounded border border-yellow-400/30">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="h-3 w-3 text-yellow-400" />
                      <span className="text-xs text-yellow-300 font-medium">Auto-corrections</span>
                    </div>
                    <p className="text-xs text-white/80">{processedText.corrections.join(', ')}</p>
                  </div>
                )}
                
                <div className="p-2 bg-green-500/20 rounded border border-green-400/30">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="h-3 w-3 text-green-400" />
                    <span className="text-xs text-green-300 font-medium">Processed Text</span>
                  </div>
                  <p className="text-sm text-white">{processedText.normalized}</p>
                </div>
              </div>
            )}
            
            <button
              onClick={handleTextAnalysis}
              disabled={isAnalyzing || !textInput.trim()}
              className="mt-3 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {t('analyzeText')}
            </button>
          </div>

          {/* Voice Input */}
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg p-4 border border-blue-400/20">
            <div className="flex items-center gap-2 mb-3">
              <Mic className="h-5 w-5 text-blue-400" />
              <h3 className="font-medium text-white">{t('voiceAnalysis')}</h3>
            </div>
            
            {/* Voice Text Display */}
            {voiceText && (
              <div className="mb-3 p-3 bg-white/10 rounded-lg border border-blue-400/30">
                <div className="flex items-center gap-2 mb-1">
                  <MessageSquare className="h-3 w-3 text-blue-400" />
                  <span className="text-xs text-blue-300 font-medium">Transcribed Text</span>
                </div>
                <p className="text-sm text-white">{voiceText}</p>
              </div>
            )}
            
            <div className="flex gap-2">
              <button
                onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
                disabled={isAnalyzing}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isRecording
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                    : 'bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isRecording ? t('stopRecording') : t('startRecording')}
              </button>
            </div>
            {isRecording && (
              <div className="flex items-center gap-2 mt-3 text-red-400">
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                <span className="text-sm">{t('recordingInProgress')}</span>
              </div>
            )}
          </div>

          {/* Facial Input */}
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-purple-400/20">
            <div className="flex items-center gap-2 mb-3">
              <Camera className="h-5 w-5 text-purple-400" />
              <h3 className="font-medium text-white">{t('facialAnalysis')}</h3>
            </div>
            
            {/* Camera Permission Check */}
            {!isCameraActive && (
              <div className="mb-3 p-3 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
                <div className="text-sm text-yellow-300 mb-2">
                  <strong>Camera Access Required:</strong>
                </div>
                <ul className="text-xs text-white/80 space-y-1">
                  <li>• Click "Activate Camera" to enable camera access</li>
                  <li>• Allow camera permissions when prompted</li>
                  <li>• Make sure no other app is using the camera</li>
                </ul>
              </div>
            )}
            
            <div className="space-y-2">
              <button
                onClick={toggleCamera}
                disabled={isAnalyzing}
                className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isCameraActive ? t('stopCamera') : t('activateCamera')}
              </button>
              {isCameraActive && (
                <div className="space-y-2">
                  <button
                    onClick={captureFacialEmotion}
                    disabled={isAnalyzing || isRealtimeActive}
                    className="w-full px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    {t('captureEmotion')}
                  </button>
                  
                  <button
                    onClick={isRealtimeActive ? stopRealtimeDetection : startRealtimeDetection}
                    disabled={isAnalyzing}
                    className={`w-full px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg ${
                      isRealtimeActive
                        ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                        : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white'
                    }`}
                  >
                    {isRealtimeActive ? 'Stop Real-time' : 'Start Real-time'}
                  </button>
                  
                  {backendConnected && (
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>Backend Connected</span>
                    </div>
                  )}
                </div>
              )}
            </div>
            {isCameraActive && (
              <div className="mt-3">
                <div className="relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-40 bg-black rounded-lg object-cover border border-purple-400/30"
                    style={{ transform: 'scaleX(-1)' }} // Mirror the video
                    onError={(e) => {
                      console.error('Video element error:', e);
                      setDebugInfo('Video display error - camera stream may still work');
                    }}
                  />
                  {!videoRef.current || videoRef.current.readyState < 2 ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                      <div className="text-white text-center">
                        <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full mx-auto mb-2"></div>
                        <div className="text-sm">Loading camera...</div>
                      </div>
                    </div>
                  ) : null}
                </div>
                <div className="text-xs text-white/60 mt-1 text-center">
                  Camera is active - {videoRef.current?.readyState >= 2 ? 'Ready' : 'Loading...'}
                </div>
                {debugInfo && (
                  <div className="text-xs text-green-400 mt-1 text-center">
                    {debugInfo}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Individual Predictions */}
          {predictions.length > 0 && (
            <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-lg p-4 border border-white/20">
              <h3 className="font-medium text-white mb-3">{t('individualPredictions')}</h3>
              <div className="space-y-2">
                {predictions.map((pred, index) => (
                  <div key={index} className={`p-3 rounded-lg ${EMOTION_COLORS[pred.emotion]} border border-white/20`}>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm">
                        {EMOTION_EMOJIS[pred.emotion]} {pred.modality}
                      </span>
                      <span className="text-sm font-medium">
                        {t(pred.emotion)} ({(pred.confidence * 100).toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fused Result */}
          {fusedEmotion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`rounded-lg p-6 ${EMOTION_COLORS[fusedEmotion.emotion]} border border-white/30 shadow-lg`}
            >
              <h3 className="font-medium text-white mb-2">{t('finalEmotion')}</h3>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{EMOTION_EMOJIS[fusedEmotion.emotion]}</span>
                <div>
                  <p className="text-lg font-semibold capitalize">{t(fusedEmotion.emotion)}</p>
                  <p className="text-sm opacity-80">
                    {t('confidence')}: {(fusedEmotion.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Controls */}
          <div className="flex gap-2">
            {predictions.length > 0 && (
              <button
                onClick={resetAnalysis}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-lg font-medium transition-all shadow-lg"
              >
                {t('resetAnalysis')}
              </button>
            )}
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-white">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">{t('analyzing')}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}