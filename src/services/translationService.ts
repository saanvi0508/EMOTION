// Translation service using google-translate-api
// Note: This is a mock implementation. In production, you'd use the actual google-translate-api

interface TranslationResult {
  text: string;
  detectedLanguage: string;
  translatedText: string;
  confidence?: number;
}

class TranslationService {
  private static instance: TranslationService;

  static getInstance(): TranslationService {
    if (!TranslationService.instance) {
      TranslationService.instance = new TranslationService();
    }
    return TranslationService.instance;
  }

  // Mock language detection
  private detectLanguage(text: string): string {
    // Simple language detection based on character patterns
    const chinesePattern = /[\u4e00-\u9fff]/;
    const arabicPattern = /[\u0600-\u06ff]/;
    const cyrillicPattern = /[\u0400-\u04ff]/;
    const devanagariPattern = /[\u0900-\u097f]/;
    const kannadaPattern = /[\u0c80-\u0cff]/;
    const japanesePattern = /[\u3040-\u309f\u30a0-\u30ff]/;
    const koreanPattern = /[\uac00-\ud7af]/;

    if (chinesePattern.test(text)) return 'zh';
    if (arabicPattern.test(text)) return 'ar';
    if (cyrillicPattern.test(text)) return 'ru';
    if (devanagariPattern.test(text)) return 'hi';
    if (kannadaPattern.test(text)) return 'kn';
    if (japanesePattern.test(text)) return 'ja';
    if (koreanPattern.test(text)) return 'ko';
    
    // Default to English for Latin script
    return 'en';
  }

  // Mock translation function
  private async mockTranslate(text: string, from: string, to: string): Promise<string> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For demo purposes, return the same text with a prefix
    if (from === to) return text;
    
    // Mock translations for common phrases
    const translations: Record<string, Record<string, string>> = {
      'hello': {
        'es': 'hola',
        'fr': 'bonjour',
        'de': 'hallo',
        'it': 'ciao',
        'pt': 'olá',
        'ru': 'привет',
        'ja': 'こんにちは',
        'ko': '안녕하세요',
        'zh': '你好',
        'hi': 'नमस्ते',
        'kn': 'ನಮಸ್ಕಾರ',
        'ar': 'مرحبا'
      },
      'happy': {
        'es': 'feliz',
        'fr': 'heureux',
        'de': 'glücklich',
        'it': 'felice',
        'pt': 'feliz',
        'ru': 'счастливый',
        'ja': '幸せ',
        'ko': '행복한',
        'zh': '快乐',
        'hi': 'खुश',
        'kn': 'ಸಂತೋಷ',
        'ar': 'سعيد'
      },
      'sad': {
        'es': 'triste',
        'fr': 'triste',
        'de': 'traurig',
        'it': 'triste',
        'pt': 'triste',
        'ru': 'грустный',
        'ja': '悲しい',
        'ko': '슬픈',
        'zh': '悲伤',
        'hi': 'उदास',
        'kn': 'ದುಃಖ',
        'ar': 'حزين'
      }
    };

    const lowerText = text.toLowerCase();
    if (translations[lowerText] && translations[lowerText][to]) {
      return translations[lowerText][to];
    }

    // Return original text with language indicator
    return `[${to.toUpperCase()}] ${text}`;
  }

  async translate(text: string, targetLanguage: string = 'en'): Promise<TranslationResult> {
    try {
      const detectedLanguage = this.detectLanguage(text);
      
      // If already in target language, return as is
      if (detectedLanguage === targetLanguage) {
        return {
          text,
          detectedLanguage,
          translatedText: text,
          confidence: 1.0
        };
      }

      // Translate to target language
      const translatedText = await this.mockTranslate(text, detectedLanguage, targetLanguage);
      
      return {
        text,
        detectedLanguage,
        translatedText,
        confidence: 0.85 // Mock confidence
      };
    } catch (error) {
      console.error('Translation error:', error);
      // Return original text if translation fails
      return {
        text,
        detectedLanguage: 'unknown',
        translatedText: text,
        confidence: 0.0
      };
    }
  }

  // Get supported languages
  getSupportedLanguages(): Array<{ code: string; name: string }> {
    return [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Spanish' },
      { code: 'fr', name: 'French' },
      { code: 'de', name: 'German' },
      { code: 'it', name: 'Italian' },
      { code: 'pt', name: 'Portuguese' },
      { code: 'ru', name: 'Russian' },
      { code: 'ja', name: 'Japanese' },
      { code: 'ko', name: 'Korean' },
      { code: 'zh', name: 'Chinese' },
      { code: 'hi', name: 'Hindi' },
      { code: 'kn', name: 'Kannada' },
      { code: 'ar', name: 'Arabic' }
    ];
  }

  // Get language name from code
  getLanguageName(code: string): string {
    const languages = this.getSupportedLanguages();
    const language = languages.find(lang => lang.code === code);
    return language ? language.name : code.toUpperCase();
  }
}

export default TranslationService;
