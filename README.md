# Emotion Detection App

A real-time emotion detection application built with React, TypeScript, and Node.js backend.

## Features

- **Multi-modal Emotion Detection**: Text, voice, and facial emotion analysis
- **Real-time Processing**: Live emotion detection using camera feed
- **Backend Integration**: Express.js server with Socket.IO for real-time communication
- **Multilingual Support**: English and Kannada language support
- **Modern UI**: Beautiful, responsive interface with Framer Motion animations

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Webcam access for facial emotion detection
- Microphone access for voice emotion detection

## Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd emotion
   ```

2. Install all dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Option 1: Run Both Frontend and Backend Together
```bash
npm run dev:full
```
This will start both the backend server (port 3000) and frontend development server (port 5173) simultaneously.

### Option 2: Run Separately

**Backend only:**
```bash
npm run dev:backend
```

**Frontend only:**
```bash
npm run dev
```

## Usage

1. **Start the Application**: Run `npm run dev:full` to start both servers
2. **Open Browser**: Navigate to `http://localhost:5173`
3. **Authentication**: Sign up or log in to access the dashboard
4. **Emotion Detection**:
   - **Text Analysis**: Type text in English or Kannada and click "Analyze Text"
   - **Voice Analysis**: Click "Start Recording" to record and analyze voice
   - **Facial Analysis**: Click "Activate Camera" to enable camera, then:
     - Click "Capture Emotion" for single analysis
     - Click "Start Real-time" for continuous emotion detection

## Backend API

The backend provides the following endpoints:

- `GET /health` - Health check
- `POST /predict` - Image emotion prediction (multipart/form-data)
- Socket.IO connection for real-time emotion detection

### Socket.IO Events

- `frame` - Send base64 image for real-time prediction
- `prediction` - Receive emotion prediction results

## Project Structure

```
emotion/
├── src/
│   ├── components/          # React components
│   ├── services/           # Backend service integration
│   ├── utils/              # Utility functions
│   ├── contexts/           # React contexts
│   └── types/              # TypeScript type definitions
├── model/                  # TensorFlow.js model directory
├── realtime-emotion-backend.js  # Backend server
└── package.json
```

## Technologies Used

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Socket.IO Client
- Axios

### Backend
- Node.js
- Express.js
- Socket.IO
- Sharp (image processing)
- CORS, Helmet (security)
- Express Rate Limit

## Development Notes

- The backend currently uses mock emotion predictions
- To use real ML models, place a TensorFlow.js model in the `./model/` directory
- The backend expects models in the format: `./model/model.json` with corresponding shard files
- Image preprocessing is configured for 48x48 grayscale input (common for FER models)

## Troubleshooting

1. **Backend Connection Issues**: Ensure the backend server is running on port 3000
2. **Camera Access**: Grant camera permissions when prompted
3. **Microphone Access**: Grant microphone permissions for voice analysis
4. **CORS Issues**: The backend is configured to allow all origins in development

## Future Enhancements

- Integration with real TensorFlow.js emotion detection models
- Improved voice emotion detection using speech analysis
- Database integration for emotion history
- Advanced emotion fusion algorithms
- Mobile app support

## License

This project is for educational and development purposes.
