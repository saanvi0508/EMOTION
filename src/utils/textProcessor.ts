// Text processing utilities for multilingual support and normalization
export class TextProcessor {
  // Kannada to English translation mapping (basic words)
  private static readonly KANNADA_TO_ENGLISH: Record<string, string> = {
    // Emotions
    'ಸಂತೋಷ': 'happy',
    'ಖುಷಿ': 'happy',
    'ಆನಂದ': 'joy',
    'ಹರ್ಷ': 'delight',
    'ದುಃಖ': 'sad',
    'ಬೇಸರ': 'sad',
    'ನೋವು': 'pain',
    'ಕೋಪ': 'angry',
    'ರೋಷ': 'rage',
    'ಸಿಟ್ಟು': 'irritated',
    'ಒತ್ತಡ': 'stress',
    'ಚಿಂತೆ': 'worry',
    'ಆತಂಕ': 'anxiety',
    'ಉತ್ಸಾಹ': 'excited',
    'ಉತ್ಸುಕತೆ': 'enthusiasm',
    
    // Common words
    'ನಾನು': 'I',
    'ನನಗೆ': 'to me',
    'ನನ್ನ': 'my',
    'ಇಂದು': 'today',
    'ನಿನ್ನೆ': 'yesterday',
    'ನಾಳೆ': 'tomorrow',
    'ಚೆನ್ನಾಗಿ': 'good',
    'ಕೆಟ್ಟ': 'bad',
    'ತುಂಬಾ': 'very',
    'ಸ್ವಲ್ಪ': 'little',
    'ಹೆಚ್ಚು': 'more',
    'ಕಡಿಮೆ': 'less',
    'ಅನಿಸುತ್ತಿದೆ': 'feeling',
    'ಆಗುತ್ತಿದೆ': 'happening',
    'ಮಾಡುತ್ತಿದ್ದೇನೆ': 'doing',
    'ಇದ್ದೇನೆ': 'am',
    'ಬಂದಿದೆ': 'came',
    'ಹೋಗುತ್ತಿದೆ': 'going'
  };

  // Common text corrections
  private static readonly CORRECTIONS: Record<string, string> = {
    // Common typos
    'teh': 'the',
    'adn': 'and',
    'taht': 'that',
    'thier': 'their',
    'recieve': 'receive',
    'seperate': 'separate',
    'definately': 'definitely',
    'occured': 'occurred',
    'begining': 'beginning',
    'untill': 'until',
    'sucessful': 'successful',
    'neccessary': 'necessary',
    
    // Emotion-related corrections
    'happi': 'happy',
    'happyy': 'happy',
    'sadd': 'sad',
    'angri': 'angry',
    'angryyy': 'angry',
    'stressd': 'stressed',
    'excitd': 'excited',
    'excitedd': 'excited',
    'gud': 'good',
    'grt': 'great',
    'awsm': 'awesome',
    'luv': 'love',
    'luvd': 'loved',
    'feelng': 'feeling',
    'feelin': 'feeling',
    'realy': 'really',
    'vry': 'very',
    'soo': 'so',
    'sooo': 'so'
  };

  static translateKannadaToEnglish(text: string): { translated: string; hasTranslation: boolean } {
    let translated = text;
    let hasTranslation = false;

    // Split text into words and translate each Kannada word
    const words = text.split(/\s+/);
    const translatedWords = words.map(word => {
      const cleanWord = word.toLowerCase().replace(/[^\w\u0C80-\u0CFF]/g, '');
      if (this.KANNADA_TO_ENGLISH[cleanWord]) {
        hasTranslation = true;
        return this.KANNADA_TO_ENGLISH[cleanWord];
      }
      return word;
    });

    translated = translatedWords.join(' ');
    return { translated, hasTranslation };
  }

  static normalizeText(text: string): { normalized: string; corrections: string[] } {
    let normalized = text.toLowerCase();
    const corrections: string[] = [];

    // Remove extra spaces and special characters
    normalized = normalized.replace(/\s+/g, ' ').trim();
    
    // Apply spell corrections
    const words = normalized.split(' ');
    const correctedWords = words.map(word => {
      const cleanWord = word.replace(/[^\w]/g, '');
      if (this.CORRECTIONS[cleanWord]) {
        corrections.push(`${cleanWord} → ${this.CORRECTIONS[cleanWord]}`);
        return word.replace(cleanWord, this.CORRECTIONS[cleanWord]);
      }
      return word;
    });

    normalized = correctedWords.join(' ');
    
    // Remove social media artifacts
    normalized = normalized.replace(/[#@]/g, '');
    normalized = normalized.replace(/(.)\1{2,}/g, '$1$1'); // Reduce repeated characters
    
    return { normalized, corrections };
  }

  static processText(text: string): {
    original: string;
    translated: string;
    normalized: string;
    corrections: string[];
    hasTranslation: boolean;
  } {
    const original = text;
    
    // First translate Kannada to English
    const { translated, hasTranslation } = this.translateKannadaToEnglish(text);
    
    // Then normalize the translated text
    const { normalized, corrections } = this.normalizeText(translated);
    
    return {
      original,
      translated,
      normalized,
      corrections,
      hasTranslation
    };
  }
}