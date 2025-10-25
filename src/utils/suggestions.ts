import { EmotionType } from '../types';

export const EMOTION_SUGGESTIONS: Record<EmotionType, string[]> = {
  happy: [
    "Capture this moment with a photo or journal entry",
    "Share your joy with someone you care about",
    "Try a new activity or hobby while you're feeling positive",
    "Practice gratitude by listing three things you're thankful for",
    "Spread positivity by doing something kind for others"
  ],
  excited: [
    "Channel your excitement into a creative project",
    "Share your enthusiasm with friends or family",
    "Make a list of goals you want to achieve",
    "Try something new that you've been wanting to do",
    "Document this energy in your journal"
  ],
  sad: [
    "Take slow, deep breaths and practice mindfulness",
    "Reach out to a trusted friend or family member",
    "Listen to calming or uplifting music",
    "Write about your feelings in your journal",
    "Do something gentle and nurturing for yourself"
  ],
  stressed: [
    "Practice the 4-7-8 breathing technique",
    "Take a short walk outside in nature",
    "Try progressive muscle relaxation",
    "Break down overwhelming tasks into smaller steps",
    "Consider meditation or mindfulness exercises"
  ],
  angry: [
    "Count to 10 and take deep breaths",
    "Go for a walk or do some physical exercise",
    "Write about what's bothering you",
    "Practice the 'STOP' technique: Stop, Take a breath, Observe, Proceed",
    "Talk to someone you trust about your feelings"
  ],
  neutral: [
    "Try a new activity to add some excitement to your day",
    "Set a small, achievable goal for yourself",
    "Connect with a friend or loved one",
    "Explore a creative hobby or interest",
    "Take a moment to appreciate something beautiful around you"
  ]
};

export const BOOK_RECOMMENDATIONS: Record<EmotionType, Array<{
  title: string;
  author: string;
  description: string;
  coverUrl: string;
}>> = {
  happy: [
    {
      title: "The Happiness Project",
      author: "Gretchen Rubin",
      description: "A year-long journey to discover what leads to true contentment and joy.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      description: "Learn how small changes can make a big difference in your happiness.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ],
  sad: [
    {
      title: "The Gifts of Imperfection",
      author: "Brené Brown",
      description: "Embrace vulnerability and imperfection to live a wholehearted life.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      title: "Option B",
      author: "Sheryl Sandberg",
      description: "Building resilience and finding joy after facing adversity.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ],
  stressed: [
    {
      title: "The Relaxation Response",
      author: "Herbert Benson",
      description: "Simple techniques to activate your body's natural ability to relax.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      title: "Mindfulness for Beginners",
      author: "Jon Kabat-Zinn",
      description: "Learn mindfulness techniques to reduce stress and increase awareness.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ],
  angry: [
    {
      title: "Anger Management Workbook",
      author: "Aaron Karmin",
      description: "Practical strategies for managing anger and improving relationships.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      title: "The Dance of Anger",
      author: "Harriet Lerner",
      description: "Understanding anger as a signal for positive change.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ],
  excited: [
    {
      title: "Big Magic",
      author: "Elizabeth Gilbert",
      description: "Creative living beyond fear and embracing your passions.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      title: "The Power of Now",
      author: "Eckhart Tolle",
      description: "Living fully in the present moment and embracing life's possibilities.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ],
  neutral: [
    {
      title: "The Four Agreements",
      author: "Don Miguel Ruiz",
      description: "Simple wisdom for personal transformation and emotional balance.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      title: "Man's Search for Meaning",
      author: "Viktor Frankl",
      description: "Finding purpose and meaning in life's experiences.",
      coverUrl: "https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ]
};