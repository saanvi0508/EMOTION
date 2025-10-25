# Enhanced Emotion Detection App

A full-stack React + Node.js emotion prediction application with multi-modal analysis including text, voice, and facial recognition.

## 🚀 Features

### Frontend (React + Vite + TypeScript)
- **Text Analysis**: Multi-language text input with emotion prediction
- **Voice Recording**: Audio recording with speech-to-text transcription
- **Facial Recognition**: Webcam-based facial emotion detection
- **Multilingual Support**: Auto-detection and translation of text/audio
- **Clean UI**: Card-based results display with confidence scores
- **Real-time Processing**: Live emotion analysis with visual feedback

### Backend (Node.js + Express)
- **REST API Endpoints**:
  - `POST /api/predict-text` - Text emotion analysis
  - `POST /api/predict-audio` - Audio emotion analysis  
  - `POST /api/predict-face` - Facial emotion analysis
- **Multilingual Support**: Text translation and language detection
- **CORS Enabled**: Cross-origin requests for frontend integration
- **Error Handling**: Comprehensive error management and logging

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **react-webcam** for camera access
- **react-speech-recognition** for voice recording
- **Framer Motion** for animations
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **Socket.IO** for real-time communication
- **Sharp** for image processing
- **Multer** for file uploads
- **CORS** for cross-origin requests
- **Helmet** for security headers

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd emotion-detection-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install additional dependencies** (if not already installed):
   ```bash
   npm install react-webcam react-speech-recognition @vitalets/google-translate-api
   ```

## 🚀 Running the Application

### Option 1: Run Both Frontend and Backend Together
```bash
npm run dev:full
```
This will start both the backend server (port 3000) and frontend development server (port 5173) simultaneously.

### Option 2: Run Separately

**Backend only:**
```bash
npm start
# or
npm run dev:backend
```

**Frontend only:**
```bash
npm run dev
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/ (shows available endpoints)

## 📱 Usage

### 1. Text Analysis
1. Navigate to the "Enhanced" tab
2. Enter text in any language in the text area
3. Click "Analyze Text"
4. View the predicted emotion and confidence score

### 2. Voice Analysis
1. Click "Start Recording" in the Voice Analysis section
2. Speak into your microphone
3. Click "Stop Recording" when finished
4. View the transcribed text and emotion prediction

### 3. Facial Analysis
1. Click "Start Camera" in the Face Analysis section
2. Allow camera permissions when prompted
3. Click "Capture & Analyze" to take a photo
4. View the facial emotion prediction

## 🔧 API Endpoints

### Text Emotion Prediction
```bash
POST /api/predict-text
Content-Type: application/json

{
  "text": "I am feeling happy today!"
}
```

**Response:**
```json
{
  "success": true,
  "emotion": "happy",
  "confidence": 0.92,
  "predictions": [
    { "label": "Happy", "probability": 0.92 },
    { "label": "Neutral", "probability": 0.05 },
    ...
  ]
}
```

### Audio Emotion Prediction
```bash
POST /api/predict-audio
Content-Type: multipart/form-data

audio: <audio-file>
```

### Face Emotion Prediction
```bash
POST /api/predict-face
Content-Type: application/json

{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
}
```

## 🌍 Multilingual Support

The app supports multiple languages with automatic detection and translation:

- **Supported Languages**: English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Hindi, Kannada, Arabic
- **Auto-Detection**: Automatically detects the input language
- **Translation**: Translates text to English before emotion analysis
- **Fallback**: Uses original text if translation fails

## 🎨 UI Features

### Emotion Cards
- **Color-coded**: Each emotion has a unique color scheme
- **Emoji Icons**: Visual representation of emotions
- **Confidence Scores**: Percentage confidence for predictions
- **Detailed Results**: Shows top 3 emotion predictions

### Real-time Feedback
- **Loading States**: Visual indicators during processing
- **Error Handling**: User-friendly error messages
- **Success Notifications**: Toast notifications for successful operations

## 🔒 Security Features

- **CORS Configuration**: Properly configured for cross-origin requests
- **Content Security Policy**: Security headers to prevent XSS attacks
- **Input Validation**: Server-side validation of all inputs
- **Error Handling**: Secure error messages without sensitive information

## 🐛 Troubleshooting

### Common Issues

1. **Camera Not Working**:
   - Ensure camera permissions are granted
   - Try refreshing the page
   - Check if another application is using the camera

2. **Microphone Not Working**:
   - Ensure microphone permissions are granted
   - Check browser compatibility (Chrome, Firefox, Edge recommended)
   - Try refreshing the page

3. **API Connection Issues**:
   - Ensure backend server is running on port 3000
   - Check console for CORS errors
   - Verify network connectivity

4. **Translation Not Working**:
   - Check internet connection
   - Verify API keys (if using real translation service)
   - Check console for error messages

### Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Edge**: Full support
- **Safari**: Limited support (some features may not work)

## 🚀 Production Deployment

### Frontend Deployment
```bash
npm run build
# Deploy the 'dist' folder to your hosting service
```

### Backend Deployment
```bash
# Set environment variables
export PORT=3000
export NODE_ENV=production

# Start the server
npm start
```

### Environment Variables
```bash
PORT=3000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com
```

## 📊 Performance Considerations

- **Image Processing**: Optimized for 48x48 grayscale images
- **Audio Processing**: Supports various audio formats
- **Real-time Updates**: Efficient Socket.IO implementation
- **Caching**: Browser caching for static assets

## 🔮 Future Enhancements

- **Real ML Models**: Integration with TensorFlow.js models
- **Advanced Translation**: Google Translate API integration
- **Emotion History**: Store and track emotion trends
- **Mobile App**: React Native version
- **Offline Support**: Service worker for offline functionality

## 📝 License

This project is for educational and development purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the console for error messages
3. Ensure all dependencies are installed
4. Verify both frontend and backend are running

---

**Happy Emotion Detection! 🎉**
