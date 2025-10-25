import axios from 'axios';
import { io, Socket } from 'socket.io-client';
import { EmotionPrediction, EmotionType } from '../types';

const API_BASE_URL = 'http://localhost:3000';

// REST API service for emotion prediction
export class EmotionBackendService {
  private static instance: EmotionBackendService;
  private socket: Socket | null = null;

  static getInstance(): EmotionBackendService {
    if (!EmotionBackendService.instance) {
      EmotionBackendService.instance = new EmotionBackendService();
    }
    return EmotionBackendService.instance;
  }

  // REST API method for image prediction
  async predictFromImage(imageFile: File): Promise<EmotionPrediction[]> {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);

      const response = await axios.post(`${API_BASE_URL}/predict`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 10000, // 10 second timeout
      });

      if (response.data.success) {
        // Convert backend response to frontend format
        return this.convertBackendPredictions(response.data.predictions);
      } else {
        throw new Error(response.data.error || 'Prediction failed');
      }
    } catch (error) {
      console.error('Error predicting from image:', error);
      throw error;
    }
  }

  // REST API method for base64 image prediction
  async predictFromBase64(base64Image: string): Promise<EmotionPrediction[]> {
    try {
      // Convert base64 to blob
      const response = await fetch(base64Image);
      const blob = await response.blob();
      const file = new File([blob], 'image.jpg', { type: 'image/jpeg' });
      
      return this.predictFromImage(file);
    } catch (error) {
      console.error('Error predicting from base64:', error);
      throw error;
    }
  }

  // Socket.IO methods for real-time prediction
  connectSocket(): Promise<Socket> {
    return new Promise((resolve, reject) => {
      if (this.socket?.connected) {
        resolve(this.socket);
        return;
      }

      this.socket = io(API_BASE_URL, {
        transports: ['websocket', 'polling'],
        timeout: 10000,
      });

      this.socket.on('connect', () => {
        console.log('Connected to emotion prediction server');
        resolve(this.socket!);
      });

      this.socket.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
        reject(error);
      });

      this.socket.on('disconnect', () => {
        console.log('Disconnected from emotion prediction server');
      });
    });
  }

  // Send frame for real-time prediction
  async predictFromFrame(base64Image: string): Promise<EmotionPrediction[]> {
    try {
      if (!this.socket?.connected) {
        await this.connectSocket();
      }

      return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject(new Error('Prediction timeout'));
        }, 10000);

        this.socket!.emit('frame', { image: base64Image });
        
        this.socket!.once('prediction', (data) => {
          clearTimeout(timeout);
          if (data.success) {
            resolve(this.convertBackendPredictions(data.predictions));
          } else {
            reject(new Error(data.error || 'Prediction failed'));
          }
        });
      });
    } catch (error) {
      console.error('Error predicting from frame:', error);
      throw error;
    }
  }

  // Disconnect socket
  disconnectSocket() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Convert backend prediction format to frontend format
  private convertBackendPredictions(backendPredictions: any[]): EmotionPrediction[] {
    return backendPredictions.map((pred, index) => {
      // Map backend labels to frontend emotion types
      const emotionMap: Record<string, EmotionType> = {
        'Happy': 'happy',
        'Sad': 'sad',
        'Angry': 'angry',
        'Fear': 'fear',
        'Surprise': 'surprise',
        'Disgust': 'disgust',
        'Love': 'love',
        'Jealousy': 'jealousy',
        'Guilt': 'guilt',
        'Shame': 'shame',
        'Pride': 'pride',
        'Gratitude': 'gratitude',
        'Hope': 'hope',
        'Disappointment': 'disappointment',
        'Relief': 'relief',
        'Nostalgia': 'nostalgia',
        'Loneliness': 'loneliness',
        'Confusion': 'confusion',
        'Curiosity': 'curiosity',
        'Boredom': 'boredom',
        'Contentment': 'contentment',
        'Frustration': 'frustration',
        'Embarrassment': 'embarrassment',
        'Envy': 'envy',
        'Sympathy': 'sympathy',
        'Empathy': 'empathy',
        'Compassion': 'compassion',
        'Neutral': 'neutral'
      };

      return {
        emotion: emotionMap[pred.label] || 'neutral',
        confidence: pred.probability,
        modality: 'facial'
      };
    });
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await axios.get(`${API_BASE_URL}/health`, { timeout: 5000 });
      return response.data.status === 'ok';
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

export default EmotionBackendService;
