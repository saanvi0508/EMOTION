import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Mic, 
  Camera, 
  Brain, 
  Loader2, 
  CheckCircle, 
  AlertCircle,
  Languages,
  Volume2,
  VolumeX
} from 'lucide-react';
import Webcam from 'react-webcam';
import { useSpeechRecognition } from 'react-speech-recognition';
import { useLanguage } from '../../contexts/LanguageContext';
import toast from 'react-hot-toast';
import axios from 'axios';

interface EmotionResult {
  emotion: string;
  confidence: number;
  predictions?: Array<{ label: string; probability: number }>;
}

interface TranslationResult {
  text: string;
  detectedLanguage: string;
  translatedText: string;
}

const EMOTION_COLORS: Record<string, string> = {
  happy: 'text-yellow-400 bg-yellow-500/20 border-yellow-400/30',
  sad: 'text-blue-400 bg-blue-500/20 border-blue-400/30',
  angry: 'text-red-400 bg-red-500/20 border-red-400/30',
  fear: 'text-purple-400 bg-purple-500/20 border-purple-400/30',
  surprise: 'text-pink-400 bg-pink-500/20 border-pink-400/30',
  disgust: 'text-green-400 bg-green-500/20 border-green-400/30',
  neutral: 'text-gray-400 bg-gray-500/20 border-gray-400/30'
};

const EMOTION_EMOJIS: Record<string, string> = {
  happy: '😀',
  sad: '😔',
  angry: '😡',
  fear: '😨',
  surprise: '😲',
  disgust: '🤢',
  neutral: '😐'
};

const API_BASE_URL = 'http://localhost:3000';

export default function EnhancedEmotionDashboard() {
  const [textInput, setTextInput] = useState('');
  const [textResult, setTextResult] = useState<EmotionResult | null>(null);
  const [audioResult, setAudioResult] = useState<EmotionResult | null>(null);
  const [faceResult, setFaceResult] = useState<EmotionResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [translation, setTranslation] = useState<TranslationResult | null>(null);
  const { t } = useLanguage();

  const webcamRef = useRef<Webcam>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Speech recognition setup
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Text emotion prediction
  const handleTextAnalysis = async () => {
    if (!textInput.trim()) {
      toast.error('Please enter some text');
      return;
    }

    setIsProcessing(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/predict-text`, {
        text: textInput
      });

      if (response.data.success) {
        setTextResult({
          emotion: response.data.emotion,
          confidence: response.data.confidence,
          predictions: response.data.predictions
        });
        toast.success('Text analyzed successfully!');
      }
    } catch (error) {
      console.error('Text analysis error:', error);
      toast.error('Failed to analyze text');
    } finally {
      setIsProcessing(false);
    }
  };

  // Audio recording and analysis
  const startAudioRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        await analyzeAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.success('Recording started...');
    } catch (error) {
      console.error('Audio recording error:', error);
      toast.error('Failed to start recording');
    }
  };

  const stopAudioRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      toast.success('Recording stopped');
    }
  };

  const analyzeAudio = async (audioBlob: Blob) => {
    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');

      const response = await axios.post(`${API_BASE_URL}/api/predict-audio`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        setAudioResult({
          emotion: response.data.emotion,
          confidence: response.data.confidence,
          predictions: response.data.predictions
        });
        toast.success('Audio analyzed successfully!');
      }
    } catch (error) {
      console.error('Audio analysis error:', error);
      toast.error('Failed to analyze audio');
    } finally {
      setIsProcessing(false);
    }
  };

  // Webcam and face analysis
  const toggleWebcam = () => {
    setIsWebcamActive(!isWebcamActive);
  };

  const captureAndAnalyze = async () => {
    if (!webcamRef.current) return;

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      toast.error('Failed to capture image');
      return;
    }

    setIsProcessing(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/predict-face`, {
        image: imageSrc
      });

      if (response.data.success) {
        setFaceResult({
          emotion: response.data.emotion,
          confidence: response.data.confidence,
          predictions: response.data.predictions
        });
        toast.success('Face analyzed successfully!');
      }
    } catch (error) {
      console.error('Face analysis error:', error);
      toast.error('Failed to analyze face');
    } finally {
      setIsProcessing(false);
    }
  };

  // Translation function (mock implementation)
  const translateText = async (text: string): Promise<TranslationResult> => {
    // Mock translation - in production, use google-translate-api
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          text,
          detectedLanguage: 'en',
          translatedText: text
        });
      }, 500);
    });
  };

  const EmotionCard = ({ result, title, icon }: { result: EmotionResult | null; title: string; icon: React.ReactNode }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
    >
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>

      {result ? (
        <div className={`p-4 rounded-lg border ${EMOTION_COLORS[result.emotion] || EMOTION_COLORS.neutral}`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{EMOTION_EMOJIS[result.emotion] || '😐'}</span>
            <div>
              <h4 className="text-lg font-semibold capitalize">{result.emotion}</h4>
              <p className="text-sm opacity-80">
                Confidence: {(result.confidence * 100).toFixed(1)}%
              </p>
            </div>
          </div>
          
          {result.predictions && (
            <div className="mt-3 space-y-1">
              <p className="text-xs opacity-70">All predictions:</p>
              {result.predictions.slice(0, 3).map((pred, index) => (
                <div key={index} className="flex justify-between text-xs">
                  <span className="capitalize">{pred.label.toLowerCase()}</span>
                  <span>{(pred.probability * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center text-white/60 py-8">
          <p>No analysis performed yet</p>
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Enhanced Emotion Detection</h1>
          <p className="text-white/80">Multi-modal emotion analysis using text, voice, and facial recognition</p>
        </motion.div>

        {/* Three Main Sections */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Text Analysis Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="h-6 w-6 text-green-400" />
              <h2 className="text-xl font-semibold text-white">Text Analysis</h2>
            </div>

            <div className="space-y-4">
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Enter text in any language..."
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                rows={4}
              />

              {translation && (
                <div className="p-3 bg-blue-500/20 rounded-lg border border-blue-400/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Languages className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-blue-300">Translation</span>
                  </div>
                  <p className="text-sm text-white">{translation.translatedText}</p>
                </div>
              )}

              <button
                onClick={handleTextAnalysis}
                disabled={isProcessing || !textInput.trim()}
                className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing...
                  </div>
                ) : (
                  'Analyze Text'
                )}
              </button>
            </div>
          </motion.div>

          {/* Audio Analysis Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <Mic className="h-6 w-6 text-blue-400" />
              <h2 className="text-xl font-semibold text-white">Voice Analysis</h2>
            </div>

            <div className="space-y-4">
              {transcript && (
                <div className="p-3 bg-blue-500/20 rounded-lg border border-blue-400/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Volume2 className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-blue-300">Transcribed Text</span>
                  </div>
                  <p className="text-sm text-white">{transcript}</p>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={isRecording ? stopAudioRecording : startAudioRecording}
                  disabled={isProcessing}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    isRecording
                      ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isRecording ? 'Stop Recording' : 'Start Recording'}
                </button>
              </div>

              {isRecording && (
                <div className="flex items-center gap-2 text-red-400">
                  <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">Recording...</span>
                </div>
              )}

              {!browserSupportsSpeechRecognition && (
                <div className="flex items-center gap-2 text-yellow-400 text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>Speech recognition not supported in this browser</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Face Analysis Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <Camera className="h-6 w-6 text-purple-400" />
              <h2 className="text-xl font-semibold text-white">Face Analysis</h2>
            </div>

            <div className="space-y-4">
              <button
                onClick={toggleWebcam}
                className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-lg font-medium transition-all"
              >
                {isWebcamActive ? 'Stop Camera' : 'Start Camera'}
              </button>

              {isWebcamActive && (
                <div className="space-y-3">
                  <Webcam
                    ref={webcamRef}
                    audio={false}
                    screenshotFormat="image/jpeg"
                    className="w-full h-48 rounded-lg object-cover border border-purple-400/30"
                  />
                  
                  <button
                    onClick={captureAndAnalyze}
                    disabled={isProcessing}
                    className="w-full px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Analyzing...
                      </div>
                    ) : (
                      'Capture & Analyze'
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Results Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          <EmotionCard
            result={textResult}
            title="Text Emotion"
            icon={<MessageSquare className="h-5 w-5 text-green-400" />}
          />
          <EmotionCard
            result={audioResult}
            title="Voice Emotion"
            icon={<Mic className="h-5 w-5 text-blue-400" />}
          />
          <EmotionCard
            result={faceResult}
            title="Facial Emotion"
            icon={<Camera className="h-5 w-5 text-purple-400" />}
          />
        </div>

        {/* Processing Indicator */}
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="flex items-center gap-3 text-white">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Processing emotion analysis...</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
