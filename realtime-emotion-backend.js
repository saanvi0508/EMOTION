/*
Real-time Emotion Prediction Backend (Node.js + Express + Socket.IO)
Filename: realtime-emotion-backend.js

What this file contains:
- An Express server with REST endpoint `/predict` that accepts image uploads (multipart/form-data) and returns emotion prediction.
- A Socket.IO realtime endpoint for streaming base64 frames: client emits 'frame' with a base64 image and server responds with 'prediction'.
- Mock emotion prediction for now (can be replaced with real ML model later).
- Uses sharp to preprocess images (resize, grayscale, normalize).

How to use:
1. Install dependencies (run in project root):
   npm install express multer socket.io sharp cors helmet express-rate-limit

2. Run the server:
   node realtime-emotion-backend.js

3. REST example (curl):
   curl -X POST -F "image=@face.jpg" http://localhost:3000/predict

4. Socket example (client JS):
   const socket = io('http://localhost:3000');
   socket.on('connect', ()=> console.log('connected'));
   socket.on('prediction', data => console.log(data));
   // send base64 frame
   socket.emit('frame', { image: base64String });

Notes / Customization:
- The preprocessing assumes the model expects shape [1,48,48,1] with pixel values normalized to [0,1].
- Replace LABELS with your model's class labels/order if different.
- For production, place the model in a secure place and consider caching predictions, batching, GPU inference, and scaling behind a load balancer.

*/

import express from 'express';
import multer from 'multer';
import http from 'http';
import { Server } from 'socket.io';
import sharp from 'sharp';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TARGET_SIZE = 48; // typical FER input (48x48). Change if your model uses other size.
const LABELS = ['Angry','Disgust','Fear','Happy','Sad','Surprise','Neutral'];

// Mock emotion prediction function (replace with real ML model)
function mockEmotionPrediction(imageBuffer) {
  // Simulate processing time
  return new Promise((resolve) => {
    setTimeout(() => {
      // Generate random but realistic emotion predictions
      const emotions = ['Happy', 'Sad', 'Angry', 'Fear', 'Surprise', 'Disgust', 'Neutral'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      
      // Generate probabilities that sum to 1
      const probabilities = Array.from({ length: 7 }, () => Math.random());
      const sum = probabilities.reduce((a, b) => a + b, 0);
      const normalizedProbs = probabilities.map(p => p / sum);
      
      const results = LABELS.map((label, i) => ({
        label: label,
        probability: normalizedProbs[i] || 0
      }));
      
      // Sort by probability descending
      results.sort((a, b) => b.probability - a.probability);
      
      resolve(results);
    }, 500); // Simulate processing time
  });
}

// Text emotion prediction
async function predictFromText(text) {
  // Enhanced text analysis with keyword matching
  const keywords = {
    'Happy': ['happy', 'joy', 'excited', 'glad', 'cheerful', 'wonderful', 'amazing', 'great', 'awesome', 'fantastic', 'delighted', 'pleased', 'content', 'blissful', 'elated', 'jubilant', 'ecstatic', 'overjoyed', 'thrilled', 'euphoric', 'radiant', 'sunny', 'bright', 'uplifted', 'merry', 'gleeful', 'bliss', 'felicity', 'mirth', 'gaiety', 'rejoice', 'celebrate', 'victory', 'success'],
    'Sad': ['sad', 'depressed', 'down', 'upset', 'cry', 'tears', 'lonely', 'blue', 'melancholy', 'gloomy', 'sorrowful', 'dejected', 'despondent', 'heartbroken', 'miserable', 'mournful', 'grief', 'devastated', 'crushed', 'disheartened', 'disappointed', 'hurt', 'pain', 'suffering', 'anguish', 'despair', 'hopeless', 'empty', 'broken', 'defeated'],
    'Angry': ['angry', 'mad', 'furious', 'rage', 'hate', 'irritated', 'annoyed', 'frustrated', 'pissed', 'livid', 'enraged', 'irate', 'incensed', 'outraged', 'wrathful', 'indignant', 'resentful', 'fuming', 'seething', 'boiling', 'explosive', 'volatile', 'hostile', 'aggressive', 'infuriated', 'exasperated', 'provoked', 'aggravated', 'vexed', 'displeased'],
    'Fear': ['afraid', 'scared', 'fear', 'terrified', 'panic', 'anxious', 'worried', 'nervous', 'frightened', 'alarmed', 'petrified', 'horrified', 'dread', 'apprehensive', 'intimidated', 'threatened', 'vulnerable', 'unsafe', 'danger', 'peril', 'risk', 'phobia', 'terror', 'dismay', 'consternation', 'trepidation'],
    'Surprise': ['surprised', 'shocked', 'amazed', 'astonished', 'startled', 'bewildered', 'confused', 'stunned', 'dumbfounded', 'flabbergasted', 'taken aback', 'caught off guard', 'unexpected', 'sudden', 'abrupt', 'out of blue', 'unforeseen', 'startling', 'remarkable', 'extraordinary', 'incredible', 'unbelievable', 'wow', 'whoa'],
    'Disgust': ['disgusted', 'revolted', 'sickened', 'repulsed', 'nauseated', 'appalled', 'horrified', 'loathing', 'abhorrence', 'repugnant', 'repulsive', 'offensive', 'distasteful', 'gross', 'yucky', 'nasty', 'vile', 'foul', 'disgusting', 'sickening', 'revolting', 'abhorrent', 'detestable', 'odious', 'repellent'],
    'Love': ['love', 'adore', 'cherish', 'treasure', 'fond', 'affectionate', 'devoted', 'passionate', 'romantic', 'intimate', 'caring', 'tender', 'warm', 'loving', 'beloved', 'darling', 'sweetheart', 'heart', 'soulmate', 'crush', 'infatuated', 'smitten', 'enamored', 'attached', 'bonded', 'connected', 'devoted', 'loyal', 'faithful'],
    'Jealousy': ['jealous', 'envious', 'covetous', 'resentful', 'bitter', 'spiteful', 'malicious', 'green-eyed', 'possessive', 'suspicious', 'distrustful', 'insecure', 'threatened', 'competitive', 'rivalrous', 'begrudging', 'grudging', 'envious', 'covetous', 'resentful', 'bitter', 'spiteful', 'malicious'],
    'Guilt': ['guilty', 'ashamed', 'remorseful', 'regretful', 'sorry', 'apologetic', 'penitent', 'contrite', 'conscience-stricken', 'self-reproachful', 'blameworthy', 'culpable', 'responsible', 'accountable', 'answerable', 'liable', 'fault', 'mistake', 'error', 'wrongdoing', 'transgression', 'sin', 'offense'],
    'Shame': ['ashamed', 'embarrassed', 'humiliated', 'mortified', 'disgraced', 'discredited', 'dishonored', 'disreputable', 'shameful', 'disgraceful', 'scandalous', 'infamous', 'notorious', 'ignominious', 'degrading', 'demeaning', 'belittling', 'humiliating', 'mortifying', 'embarrassing', 'awkward', 'uncomfortable'],
    'Pride': ['proud', 'accomplished', 'achieved', 'successful', 'victorious', 'triumphant', 'confident', 'self-assured', 'self-confident', 'dignified', 'honorable', 'noble', 'esteemed', 'respected', 'admired', 'revered', 'venerated', 'honored', 'glorified', 'exalted', 'elevated', 'superior', 'excellent', 'outstanding', 'remarkable'],
    'Gratitude': ['grateful', 'thankful', 'appreciative', 'indebted', 'obliged', 'blessed', 'fortunate', 'lucky', 'privileged', 'honored', 'touched', 'moved', 'inspired', 'uplifted', 'thank you', 'thanks', 'appreciation', 'recognition', 'acknowledgment', 'recognition', 'blessing', 'gift', 'favor', 'kindness', 'generosity'],
    'Hope': ['hopeful', 'optimistic', 'confident', 'positive', 'upbeat', 'cheerful', 'bright', 'promising', 'encouraging', 'reassuring', 'comforting', 'inspiring', 'uplifting', 'motivating', 'encouraging', 'supportive', 'faith', 'belief', 'trust', 'confidence', 'expectation', 'anticipation', 'aspiration', 'dream', 'wish', 'desire'],
    'Disappointment': ['disappointed', 'let down', 'disheartened', 'discouraged', 'disillusioned', 'disenchanted', 'frustrated', 'dissatisfied', 'unfulfilled', 'unsatisfied', 'displeased', 'discontented', 'disgruntled', 'displeased', 'unhappy', 'sad', 'downcast', 'dejected', 'crestfallen', 'defeated', 'beaten', 'crushed', 'devastated', 'shattered', 'broken'],
    'Relief': ['relieved', 'comforted', 'reassured', 'calmed', 'soothed', 'eased', 'lightened', 'unburdened', 'freed', 'liberated', 'released', 'unleashed', 'unlocked', 'opened', 'cleared', 'resolved', 'settled', 'concluded', 'finished', 'completed', 'done', 'accomplished', 'achieved', 'succeeded', 'triumphed', 'victorious'],
    'Nostalgia': ['nostalgic', 'sentimental', 'melancholy', 'wistful', 'yearning', 'longing', 'homesick', 'homesick', 'missing', 'remembering', 'reminiscing', 'recollecting', 'recalling', 'reflecting', 'pondering', 'contemplating', 'thinking', 'dreaming', 'wishing', 'hoping', 'desiring', 'craving', 'pining', 'aching', 'hurting'],
    'Loneliness': ['lonely', 'isolated', 'alone', 'solitary', 'deserted', 'abandoned', 'forsaken', 'neglected', 'ignored', 'unwanted', 'unloved', 'unappreciated', 'unvalued', 'disconnected', 'detached', 'separated', 'divided', 'split', 'broken', 'shattered', 'empty', 'void', 'hollow', 'vacant', 'barren', 'desolate', 'bleak'],
    'Confusion': ['confused', 'bewildered', 'perplexed', 'puzzled', 'baffled', 'mystified', 'stumped', 'lost', 'disoriented', 'unclear', 'uncertain', 'unsure', 'doubtful', 'skeptical', 'questioning', 'wondering', 'curious', 'inquisitive', 'investigating', 'exploring', 'searching', 'seeking', 'hunting', 'looking', 'trying', 'attempting'],
    'Curiosity': ['curious', 'inquisitive', 'interested', 'intrigued', 'fascinated', 'captivated', 'engrossed', 'absorbed', 'focused', 'attentive', 'alert', 'aware', 'conscious', 'mindful', 'observant', 'perceptive', 'insightful', 'wise', 'knowledgeable', 'learned', 'educated', 'informed', 'aware', 'conscious', 'mindful'],
    'Boredom': ['bored', 'tired', 'weary', 'exhausted', 'drained', 'spent', 'fatigued', 'worn out', 'dull', 'tedious', 'monotonous', 'repetitive', 'routine', 'mundane', 'ordinary', 'uninteresting', 'unexciting', 'uninspiring', 'unmotivating', 'unstimulating', 'unengaging', 'uninvolving', 'unattractive', 'unappealing', 'uninviting'],
    'Contentment': ['content', 'satisfied', 'pleased', 'happy', 'fulfilled', 'complete', 'whole', 'peaceful', 'serene', 'tranquil', 'calm', 'quiet', 'still', 'stable', 'steady', 'balanced', 'harmonious', 'unified', 'integrated', 'cohesive', 'coherent', 'consistent', 'reliable', 'dependable', 'trustworthy', 'faithful'],
    'Frustration': ['frustrated', 'annoyed', 'irritated', 'exasperated', 'aggravated', 'vexed', 'bothered', 'disturbed', 'troubled', 'worried', 'concerned', 'anxious', 'nervous', 'tense', 'stressed', 'strained', 'pressured', 'overwhelmed', 'burdened', 'weighted', 'loaded', 'heavy', 'oppressed', 'suppressed', 'repressed'],
    'Embarrassment': ['embarrassed', 'ashamed', 'humiliated', 'mortified', 'disgraced', 'discredited', 'dishonored', 'disreputable', 'shameful', 'disgraceful', 'scandalous', 'infamous', 'notorious', 'ignominious', 'degrading', 'demeaning', 'belittling', 'humiliating', 'mortifying', 'awkward', 'uncomfortable', 'uneasy', 'nervous', 'anxious'],
    'Envy': ['envious', 'jealous', 'covetous', 'resentful', 'bitter', 'spiteful', 'malicious', 'green-eyed', 'possessive', 'suspicious', 'distrustful', 'insecure', 'threatened', 'competitive', 'rivalrous', 'begrudging', 'grudging', 'envious', 'covetous', 'resentful', 'bitter', 'spiteful', 'malicious', 'hostile', 'antagonistic'],
    'Sympathy': ['sympathetic', 'compassionate', 'understanding', 'empathetic', 'caring', 'kind', 'gentle', 'tender', 'soft', 'warm', 'loving', 'affectionate', 'devoted', 'loyal', 'faithful', 'true', 'genuine', 'sincere', 'honest', 'authentic', 'real', 'natural', 'spontaneous', 'unforced', 'unaffected', 'unpretentious'],
    'Empathy': ['empathetic', 'understanding', 'compassionate', 'sympathetic', 'caring', 'kind', 'gentle', 'tender', 'soft', 'warm', 'loving', 'affectionate', 'devoted', 'loyal', 'faithful', 'true', 'genuine', 'sincere', 'honest', 'authentic', 'real', 'natural', 'spontaneous', 'unforced', 'unaffected', 'unpretentious'],
    'Compassion': ['compassionate', 'sympathetic', 'understanding', 'empathetic', 'caring', 'kind', 'gentle', 'tender', 'soft', 'warm', 'loving', 'affectionate', 'devoted', 'loyal', 'faithful', 'true', 'genuine', 'sincere', 'honest', 'authentic', 'real', 'natural', 'spontaneous', 'unforced', 'unaffected', 'unpretentious'],
    'Neutral': ['okay', 'fine', 'normal', 'average', 'usual', 'typical', 'regular', 'standard', 'ordinary', 'moderate', 'balanced', 'stable', 'calm', 'peaceful', 'composed', 'steady', 'even', 'equilibrium', 'centered', 'grounded', 'stable', 'consistent', 'routine', 'mundane', 'unremarkable', 'unexceptional', 'middle', 'moderate', 'temperate']
  };

  const cleanText = text.toLowerCase().replace(/[^\w\s]/g, ' ');
  const words = cleanText.split(/\s+/);
  
  const scores = {};
  Object.keys(keywords).forEach(emotion => {
    scores[emotion] = 0;
    keywords[emotion].forEach(keyword => {
      if (words.includes(keyword)) {
        scores[emotion] += 1;
      }
    });
  });

  // Find dominant emotion
  const dominantEmotion = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
  const maxScore = Math.max(...Object.values(scores));
  const confidence = Math.min(maxScore / words.length + 0.3, 0.95);

  // Generate results
  const results = LABELS.map(label => ({
    label: label,
    probability: label === dominantEmotion ? confidence : Math.random() * 0.1
  }));

  // Normalize probabilities
  const sum = results.reduce((a, b) => a + b.probability, 0);
  results.forEach(result => {
    result.probability = result.probability / sum;
  });

  results.sort((a, b) => b.probability - a.probability);
  return results;
}

// Audio emotion prediction
async function predictFromAudio(audioBuffer) {
  // Simulate audio analysis
  return new Promise((resolve) => {
    setTimeout(() => {
      const emotions = ['Happy', 'Sad', 'Angry', 'Fear', 'Surprise', 'Disgust', 'Neutral'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      
      const probabilities = Array.from({ length: 7 }, () => Math.random());
      const sum = probabilities.reduce((a,b) => a+b, 0);
      const normalizedProbs = probabilities.map(p => p / sum);
      
      const results = LABELS.map((label, i) => ({
        label: label,
        probability: normalizedProbs[i] || 0
      }));
      
      results.sort((a, b) => b.probability - a.probability);
      resolve(results);
    }, 800);
  });
}

function preprocessImageBuffer(buffer) {
  // Use sharp to resize, convert to greyscale and return a Float32Array normalized [0,1]
  return sharp(buffer)
    .resize(TARGET_SIZE, TARGET_SIZE)
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true })
    .then(({ data, info }) => {
      // data is Uint8 array length TARGET_SIZE*TARGET_SIZE, single channel
      const float32 = new Float32Array(data.length);
      for (let i = 0; i < data.length; i++) {
        float32[i] = data[i] / 255.0; // normalize
      }
      return { data: float32, info };
    });
}

async function predictFromBuffer(buffer) {
  try {
    // Preprocess the image
    const processed = await preprocessImageBuffer(buffer);
    
    // For now, use mock prediction (replace with real ML model)
    const results = await mockEmotionPrediction(buffer);
    
    return results;
  } catch (error) {
    console.error('Prediction error:', error);
    throw error;
  }
}

(async () => {
  const app = express();
  const server = http.createServer(app);
  const io = new Server(server, { cors: { origin: '*' } });

  // basic security and limits
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '5mb' }));

  const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
  app.use(limiter);

  // Multer setup for single file upload
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 4 * 1024 * 1024 } });

  // REST endpoint: POST /predict (form-data key: image) - Legacy
  app.post('/predict', upload.single('image'), async (req, res) => {
    try {
      if (!req.file || !req.file.buffer) return res.status(400).json({ error: 'No image uploaded (use key `image`)' });
      const results = await predictFromBuffer(req.file.buffer);
      res.json({ success: true, predictions: results });
    } catch (err) {
      console.error('Prediction error', err);
      res.status(500).json({ error: 'Prediction failed', details: err.message });
    }
  });

  // New API endpoints
  // POST /api/predict-text
  app.post('/api/predict-text', async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) return res.status(400).json({ error: 'Text is required' });
      
      const results = await predictFromText(text);
      res.json({ 
        success: true, 
        emotion: results[0].label.toLowerCase(),
        confidence: results[0].probability,
        predictions: results
      });
    } catch (err) {
      console.error('Text prediction error', err);
      res.status(500).json({ error: 'Text prediction failed', details: err.message });
    }
  });

  // POST /api/predict-audio
  app.post('/api/predict-audio', upload.single('audio'), async (req, res) => {
    try {
      if (!req.file || !req.file.buffer) return res.status(400).json({ error: 'Audio file is required' });
      
      // For now, we'll use mock audio analysis
      // In production, you'd integrate with speech-to-text API
      const results = await predictFromAudio(req.file.buffer);
      res.json({ 
        success: true, 
        emotion: results[0].label.toLowerCase(),
        confidence: results[0].probability,
        predictions: results
      });
    } catch (err) {
      console.error('Audio prediction error', err);
      res.status(500).json({ error: 'Audio prediction failed', details: err.message });
    }
  });

  // POST /api/predict-face
  app.post('/api/predict-face', async (req, res) => {
    try {
      const { image } = req.body;
      if (!image) return res.status(400).json({ error: 'Image is required' });
      
      // Convert base64 to buffer
      const base64Data = image.replace(/^data:image\/[a-z]+;base64,/, '');
      const buffer = Buffer.from(base64Data, 'base64');
      
      const results = await predictFromBuffer(buffer);
      res.json({ 
        success: true, 
        emotion: results[0].label.toLowerCase(),
        confidence: results[0].probability,
        predictions: results
      });
    } catch (err) {
      console.error('Face prediction error', err);
      res.status(500).json({ error: 'Face prediction failed', details: err.message });
    }
  });

  // Root route
  app.get('/', (req, res) => res.json({ 
    message: 'Emotion Detection Backend API', 
    status: 'running',
    endpoints: {
      health: '/health',
      predict: 'POST /predict',
      socket: 'Socket.IO connection available'
    }
  }));

  // Simple healthcheck
  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  // Test API endpoint
  app.get('/test/api', (req, res) => res.json({ 
    message: 'Test API endpoint working',
    timestamp: new Date().toISOString(),
    status: 'success'
  }));

  // Socket.IO realtime: clients send 'frame' with { image: base64DataURI or base64 string }
  io.on('connection', (socket) => {
    console.log('client connected', socket.id);

    socket.on('frame', async (payload) => {
      try {
        if (!payload || !payload.image) return socket.emit('prediction', { error: 'no image provided' });
        // accept data URLs e.g. data:image/png;base64,xxxx
        let base64 = payload.image;
        const commaIdx = base64.indexOf(',');
        if (commaIdx !== -1) base64 = base64.slice(commaIdx + 1);
        const buffer = Buffer.from(base64, 'base64');
        const results = await predictFromBuffer(buffer);
        socket.emit('prediction', { success: true, predictions: results });
      } catch (err) {
        console.error('Realtime predict error', err);
        socket.emit('prediction', { success: false, error: err.message });
      }
    });

    socket.on('disconnect', () => console.log('client disconnected', socket.id));
  });

  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})();
