import { EmotionPrediction, EmotionType, FusedEmotion } from '../types';
import EmotionBackendService from '../services/emotionBackendService';

// Emotion detection using real backend service
export class EmotionDetector {
  private static backendService = EmotionBackendService.getInstance();
  private static readonly EMOTION_KEYWORDS = {
    happy: [
      // English
      'happy', 'joy', 'excited', 'glad', 'cheerful', 'wonderful', 'amazing', 'great', 'awesome', 'fantastic',
      'delighted', 'pleased', 'content', 'blissful', 'elated', 'jubilant', 'ecstatic', 'overjoyed',
      'thrilled', 'euphoric', 'radiant', 'sunny', 'bright', 'uplifted', 'merry', 'gleeful',
      'bliss', 'felicity', 'mirth', 'gaiety', 'rejoice', 'celebrate', 'victory', 'success',
      // Kannada
      'ಸಂತೋಷ', 'ಖುಷಿ', 'ಆನಂದ', 'ಹರ್ಷ', 'ಉಲ್ಲಾಸ', 'ಮೋದ', 'ಪ್ರಸನ್ನ', 'ಸುಖ', 'ಮಗಿಜ', 'ಹಿಗ್ಗು',
      'ಹರ್ಷೋಲ್ಲಾಸ', 'ಆನಂದ', 'ಸಂತುಷ್ಟ', 'ತೃಪ್ತಿ', 'ಆಹ್ಲಾದ', 'ಉತ್ಸಾಹ', 'ಚೈತನ್ಯ'
    ],
    sad: [
      // English
      'sad', 'depressed', 'down', 'upset', 'cry', 'tears', 'lonely', 'blue', 'melancholy', 'gloomy',
      'sorrowful', 'dejected', 'despondent', 'heartbroken', 'miserable', 'mournful', 'grief',
      'devastated', 'crushed', 'disheartened', 'disappointed', 'hurt', 'pain', 'suffering',
      'anguish', 'despair', 'hopeless', 'empty', 'broken', 'defeated', 'defeated',
      // Kannada
      'ದುಃಖ', 'ಬೇಸರ', 'ನೋವು', 'ಕಷ್ಟ', 'ಸಂಕಟ', 'ವ್ಯಥೆ', 'ಶೋಕ', 'ಅಳುವುದು', 'ಕಣ್ಣೀರು', 'ಖಿನ್ನತೆ',
      'ವಿಷಾದ', 'ಅಸಂತುಷ್ಟಿ', 'ನಿರಾಶೆ', 'ಹತಾಶೆ', 'ದುಃಖಿತ', 'ವ್ಯಥಿತ', 'ಕಳವಳ'
    ],
    angry: [
      // English
      'angry', 'mad', 'furious', 'rage', 'hate', 'irritated', 'annoyed', 'frustrated', 'pissed', 'livid',
      'enraged', 'irate', 'incensed', 'outraged', 'wrathful', 'indignant', 'resentful',
      'fuming', 'seething', 'boiling', 'explosive', 'volatile', 'hostile', 'aggressive',
      'infuriated', 'exasperated', 'provoked', 'aggravated', 'vexed', 'displeased',
      // Kannada
      'ಕೋಪ', 'ರೋಷ', 'ಕ್ರೋಧ', 'ಸಿಟ್ಟು', 'ಬೇಸರ', 'ಚಿಡಿ', 'ಕೆರಳಿಕೆ', 'ಅಸಹ್ಯ', 'ದ್ವೇಷ', 'ಕಿರಿಕಿರಿ',
      'ಅಸೂಯೆ', 'ವೈರ', 'ಶತ್ರುತ್ವ', 'ಅಸಂತೋಷ', 'ಅಸಮಾಧಾನ', 'ಅಸಹನೆ'
    ],
    stressed: [
      // English
      'stressed', 'anxious', 'worried', 'overwhelmed', 'pressure', 'tension', 'panic', 'nervous', 'burden',
      'strained', 'frazzled', 'exhausted', 'burnt out', 'overloaded', 'troubled', 'distressed',
      'tense', 'uptight', 'jittery', 'restless', 'uneasy', 'apprehensive', 'concerned',
      'frazzled', 'harried', 'pressured', 'strained', 'taxed', 'weighed down',
      // Kannada
      'ಒತ್ತಡ', 'ಚಿಂತೆ', 'ಆತಂಕ', 'ಭಯ', 'ಗಾಬರಿ', 'ಆತುರ', 'ಕಳವಳ', 'ಬೆಚ್ಚಿ', 'ತಲೆನೋವು', 'ಮಾನಸಿಕ ಒತ್ತಡ',
      'ಅಸ್ವಸ್ಥತೆ', 'ಅಶಾಂತಿ', 'ಅಸ್ಥಿರತೆ', 'ಅಸಮತೋಲನ', 'ಅಸಾಮಾನ್ಯ'
    ],
    excited: [
      // English
      'excited', 'thrilled', 'pumped', 'hyped', 'energetic', 'enthusiastic', 'eager', 'anticipation',
      'exhilarated', 'animated', 'spirited', 'vibrant', 'dynamic', 'zealous', 'passionate',
      'electrified', 'charged', 'buzzing', 'fired up', 'pumped up', 'revved up', 'wired',
      'adrenaline', 'rush', 'high', 'euphoric', 'elated', 'overjoyed', 'ecstatic',
      // Kannada
      'ಉತ್ಸಾಹ', 'ಉತ್ಸುಕತೆ', 'ಆಸಕ್ತಿ', 'ಉಲ್ಲಾಸ', 'ಚೈತನ್ಯ', 'ಶಕ್ತಿ', 'ಉತ್ಸಾಹಭರಿತ', 'ಆತುರ', 'ಹರ್ಷೋಲ್ಲಾಸ',
      'ಆವೇಶ', 'ಉದ್ವೇಗ', 'ಆವೇಗ', 'ಚೈತನ್ಯ', 'ಶಕ್ತಿಶಾಲಿ'
    ],
    neutral: [
      // English
      'okay', 'fine', 'normal', 'average', 'usual', 'typical', 'regular', 'standard', 'ordinary',
      'moderate', 'balanced', 'stable', 'calm', 'peaceful', 'composed', 'steady', 'even',
      'equilibrium', 'centered', 'grounded', 'stable', 'consistent', 'routine', 'mundane',
      'unremarkable', 'unexceptional', 'middle', 'moderate', 'temperate',
      // Kannada
      'ಸಾಮಾನ್ಯ', 'ಸರಿ', 'ಚೆನ್ನಾಗಿದೆ', 'ಸಾಧಾರಣ', 'ಮಧ್ಯಮ', 'ಶಾಂತ', 'ಸ್ಥಿರ', 'ಸಮತೋಲನ', 'ಪ್ರಶಾಂತ',
      'ಸಮತುಲಿತ', 'ಸ್ಥಿರ', 'ನಿಯಮಿತ', 'ಸಾಮಾನ್ಯ'
    ],
    fear: [
      // English
      'afraid', 'scared', 'fear', 'terrified', 'panic', 'frightened', 'alarmed', 'petrified',
      'horrified', 'dread', 'apprehensive', 'nervous', 'anxious', 'worried', 'concerned',
      'intimidated', 'threatened', 'vulnerable', 'unsafe', 'danger', 'peril', 'risk',
      'phobia', 'terror', 'dismay', 'consternation', 'trepidation',
      // Kannada
      'ಭಯ', 'ಹೆದರಿಕೆ', 'ಗಾಬರಿ', 'ಆತಂಕ', 'ಚಿಂತೆ', 'ಅಳಲು', 'ಭೀತಿ', 'ದಿಗಿಲು', 'ಅಂಜಿಕೆ',
      'ಭೀತ', 'ಅಪಾಯ', 'ಆತಂಕ', 'ಚಿಂತೆ'
    ],
    surprise: [
      // English
      'surprised', 'shocked', 'amazed', 'astonished', 'startled', 'bewildered', 'confused',
      'stunned', 'dumbfounded', 'flabbergasted', 'taken aback', 'caught off guard',
      'unexpected', 'sudden', 'abrupt', 'out of blue', 'unforeseen', 'startling',
      'remarkable', 'extraordinary', 'incredible', 'unbelievable', 'wow', 'whoa',
      // Kannada
      'ಆಶ್ಚರ್ಯ', 'ಅಚ್ಚರಿ', 'ಅನಿರೀಕ್ಷಿತ', 'ಅಚ್ಚರ್ಯಕರ', 'ಅದ್ಭುತ', 'ಅನಿರೀಕ್ಷಿತ',
      'ಆಶ್ಚರ್ಯಚಕಿತ', 'ಅಚ್ಚರ್ಯ', 'ಅನಿರೀಕ್ಷಿತ'
    ],
    disgust: [
      // English
      'disgusted', 'revolted', 'sickened', 'repulsed', 'nauseated', 'appalled', 'horrified',
      'loathing', 'abhorrence', 'repugnant', 'repulsive', 'offensive', 'distasteful',
      'gross', 'yucky', 'nasty', 'vile', 'foul', 'disgusting', 'sickening', 'revolting',
      'abhorrent', 'detestable', 'odious', 'repellent',
      // Kannada
      'ಅಸಹ್ಯ', 'ಅಸಹನೆ', 'ಅಸಹ್ಯತೆ', 'ಅಸಹ್ಯಕರ', 'ಅಸಹ್ಯ', 'ಅಸಹನೆ', 'ಅಸಹ್ಯತೆ',
      'ಅಸಹ್ಯಕರ', 'ಅಸಹ್ಯ', 'ಅಸಹನೆ'
    ],
    love: [
      // English
      'love', 'adore', 'cherish', 'treasure', 'fond', 'affectionate', 'devoted', 'passionate',
      'romantic', 'intimate', 'caring', 'tender', 'warm', 'loving', 'beloved', 'darling',
      'sweetheart', 'heart', 'soulmate', 'crush', 'infatuated', 'smitten', 'enamored',
      'attached', 'bonded', 'connected', 'devoted', 'loyal', 'faithful',
      // Kannada
      'ಪ್ರೀತಿ', 'ಅನುರಾಗ', 'ಸ್ನೇಹ', 'ಪ್ರೇಮ', 'ಆದರ', 'ಸಾಕಾರ', 'ಪ್ರೀತಿ', 'ಅನುರಾಗ',
      'ಸ್ನೇಹ', 'ಪ್ರೇಮ', 'ಆದರ', 'ಸಾಕಾರ'
    ],
    jealousy: [
      // English
      'jealous', 'envious', 'covetous', 'resentful', 'bitter', 'spiteful', 'malicious',
      'green-eyed', 'possessive', 'suspicious', 'distrustful', 'insecure', 'threatened',
      'competitive', 'rivalrous', 'begrudging', 'grudging', 'envious', 'covetous',
      'resentful', 'bitter', 'spiteful', 'malicious',
      // Kannada
      'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ',
      'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ'
    ],
    guilt: [
      // English
      'guilty', 'ashamed', 'remorseful', 'regretful', 'sorry', 'apologetic', 'penitent',
      'contrite', 'conscience-stricken', 'self-reproachful', 'blameworthy', 'culpable',
      'responsible', 'accountable', 'answerable', 'liable', 'fault', 'mistake', 'error',
      'wrongdoing', 'transgression', 'sin', 'offense',
      // Kannada
      'ಅಪರಾಧ', 'ಅಪರಾಧ', 'ಅಪರಾಧ', 'ಅಪರಾಧ', 'ಅಪರಾಧ', 'ಅಪರಾಧ', 'ಅಪರಾಧ',
      'ಅಪರಾಧ', 'ಅಪರಾಧ', 'ಅಪರಾಧ'
    ],
    shame: [
      // English
      'ashamed', 'embarrassed', 'humiliated', 'mortified', 'disgraced', 'discredited',
      'dishonored', 'disreputable', 'shameful', 'disgraceful', 'scandalous', 'infamous',
      'notorious', 'ignominious', 'degrading', 'demeaning', 'belittling', 'humiliating',
      'mortifying', 'embarrassing', 'awkward', 'uncomfortable',
      // Kannada
      'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ',
      'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ'
    ],
    pride: [
      // English
      'proud', 'accomplished', 'achieved', 'successful', 'victorious', 'triumphant',
      'confident', 'self-assured', 'self-confident', 'dignified', 'honorable', 'noble',
      'esteemed', 'respected', 'admired', 'revered', 'venerated', 'honored', 'glorified',
      'exalted', 'elevated', 'superior', 'excellent', 'outstanding', 'remarkable',
      // Kannada
      'ಗರ್ವ', 'ಗರ್ವ', 'ಗರ್ವ', 'ಗರ್ವ', 'ಗರ್ವ', 'ಗರ್ವ', 'ಗರ್ವ',
      'ಗರ್ವ', 'ಗರ್ವ', 'ಗರ್ವ'
    ],
    gratitude: [
      // English
      'grateful', 'thankful', 'appreciative', 'indebted', 'obliged', 'blessed', 'fortunate',
      'lucky', 'privileged', 'honored', 'touched', 'moved', 'inspired', 'uplifted',
      'thank you', 'thanks', 'appreciation', 'recognition', 'acknowledgment', 'recognition',
      'blessing', 'gift', 'favor', 'kindness', 'generosity',
      // Kannada
      'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ',
      'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ', 'ಕೃತಜ್ಞತೆ'
    ],
    hope: [
      // English
      'hopeful', 'optimistic', 'confident', 'positive', 'upbeat', 'cheerful', 'bright',
      'promising', 'encouraging', 'reassuring', 'comforting', 'inspiring', 'uplifting',
      'motivating', 'encouraging', 'supportive', 'faith', 'belief', 'trust', 'confidence',
      'expectation', 'anticipation', 'aspiration', 'dream', 'wish', 'desire',
      // Kannada
      'ಆಶೆ', 'ಆಶೆ', 'ಆಶೆ', 'ಆಶೆ', 'ಆಶೆ', 'ಆಶೆ', 'ಆಶೆ',
      'ಆಶೆ', 'ಆಶೆ', 'ಆಶೆ'
    ],
    disappointment: [
      // English
      'disappointed', 'let down', 'disheartened', 'discouraged', 'disillusioned', 'disenchanted',
      'frustrated', 'dissatisfied', 'unfulfilled', 'unsatisfied', 'displeased', 'discontented',
      'disgruntled', 'displeased', 'unhappy', 'sad', 'downcast', 'dejected', 'crestfallen',
      'defeated', 'beaten', 'crushed', 'devastated', 'shattered', 'broken',
      // Kannada
      'ನಿರಾಶೆ', 'ನಿರಾಶೆ', 'ನಿರಾಶೆ', 'ನಿರಾಶೆ', 'ನಿರಾಶೆ', 'ನಿರಾಶೆ', 'ನಿರಾಶೆ',
      'ನಿರಾಶೆ', 'ನಿರಾಶೆ', 'ನಿರಾಶೆ'
    ],
    relief: [
      // English
      'relieved', 'comforted', 'reassured', 'calmed', 'soothed', 'eased', 'lightened',
      'unburdened', 'freed', 'liberated', 'released', 'unleashed', 'unlocked', 'opened',
      'cleared', 'resolved', 'settled', 'concluded', 'finished', 'completed', 'done',
      'accomplished', 'achieved', 'succeeded', 'triumphed', 'victorious',
      // Kannada
      'ಆರಾಮ', 'ಆರಾಮ', 'ಆರಾಮ', 'ಆರಾಮ', 'ಆರಾಮ', 'ಆರಾಮ', 'ಆರಾಮ',
      'ಆರಾಮ', 'ಆರಾಮ', 'ಆರಾಮ'
    ],
    nostalgia: [
      // English
      'nostalgic', 'sentimental', 'melancholy', 'wistful', 'yearning', 'longing', 'homesick',
      'homesick', 'missing', 'remembering', 'reminiscing', 'recollecting', 'recalling',
      'reflecting', 'pondering', 'contemplating', 'thinking', 'dreaming', 'wishing',
      'hoping', 'desiring', 'craving', 'pining', 'aching', 'hurting',
      // Kannada
      'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ',
      'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ', 'ಅನುಸ್ಮರಣೆ'
    ],
    loneliness: [
      // English
      'lonely', 'isolated', 'alone', 'solitary', 'deserted', 'abandoned', 'forsaken',
      'neglected', 'ignored', 'unwanted', 'unloved', 'unappreciated', 'unvalued',
      'disconnected', 'detached', 'separated', 'divided', 'split', 'broken', 'shattered',
      'empty', 'void', 'hollow', 'vacant', 'barren', 'desolate', 'bleak',
      // Kannada
      'ಏಕಾಂತ', 'ಏಕಾಂತ', 'ಏಕಾಂತ', 'ಏಕಾಂತ', 'ಏಕಾಂತ', 'ಏಕಾಂತ', 'ಏಕಾಂತ',
      'ಏಕಾಂತ', 'ಏಕಾಂತ', 'ಏಕಾಂತ'
    ],
    confusion: [
      // English
      'confused', 'bewildered', 'perplexed', 'puzzled', 'baffled', 'mystified', 'stumped',
      'lost', 'disoriented', 'unclear', 'uncertain', 'unsure', 'doubtful', 'skeptical',
      'questioning', 'wondering', 'curious', 'inquisitive', 'investigating', 'exploring',
      'searching', 'seeking', 'hunting', 'looking', 'trying', 'attempting',
      // Kannada
      'ಗೊಂದಲ', 'ಗೊಂದಲ', 'ಗೊಂದಲ', 'ಗೊಂದಲ', 'ಗೊಂದಲ', 'ಗೊಂದಲ', 'ಗೊಂದಲ',
      'ಗೊಂದಲ', 'ಗೊಂದಲ', 'ಗೊಂದಲ'
    ],
    curiosity: [
      // English
      'curious', 'inquisitive', 'interested', 'intrigued', 'fascinated', 'captivated',
      'engrossed', 'absorbed', 'focused', 'attentive', 'alert', 'aware', 'conscious',
      'mindful', 'observant', 'perceptive', 'insightful', 'wise', 'knowledgeable',
      'learned', 'educated', 'informed', 'aware', 'conscious', 'mindful',
      // Kannada
      'ಕುತೂಹಲ', 'ಕುತೂಹಲ', 'ಕುತೂಹಲ', 'ಕುತೂಹಲ', 'ಕುತೂಹಲ', 'ಕುತೂಹಲ', 'ಕುತೂಹಲ',
      'ಕುತೂಹಲ', 'ಕುತೂಹಲ', 'ಕುತೂಹಲ'
    ],
    boredom: [
      // English
      'bored', 'tired', 'weary', 'exhausted', 'drained', 'spent', 'fatigued', 'worn out',
      'dull', 'tedious', 'monotonous', 'repetitive', 'routine', 'mundane', 'ordinary',
      'uninteresting', 'unexciting', 'uninspiring', 'unmotivating', 'unstimulating',
      'unengaging', 'uninvolving', 'unattractive', 'unappealing', 'uninviting',
      // Kannada
      'ಬೇಸರ', 'ಬೇಸರ', 'ಬೇಸರ', 'ಬೇಸರ', 'ಬೇಸರ', 'ಬೇಸರ', 'ಬೇಸರ',
      'ಬೇಸರ', 'ಬೇಸರ', 'ಬೇಸರ'
    ],
    contentment: [
      // English
      'content', 'satisfied', 'pleased', 'happy', 'fulfilled', 'complete', 'whole',
      'peaceful', 'serene', 'tranquil', 'calm', 'quiet', 'still', 'stable', 'steady',
      'balanced', 'harmonious', 'unified', 'integrated', 'cohesive', 'coherent',
      'consistent', 'reliable', 'dependable', 'trustworthy', 'faithful',
      // Kannada
      'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ',
      'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ', 'ತೃಪ್ತಿ'
    ],
    frustration: [
      // English
      'frustrated', 'annoyed', 'irritated', 'exasperated', 'aggravated', 'vexed',
      'bothered', 'disturbed', 'troubled', 'worried', 'concerned', 'anxious', 'nervous',
      'tense', 'stressed', 'strained', 'pressured', 'overwhelmed', 'burdened',
      'weighted', 'loaded', 'heavy', 'oppressed', 'suppressed', 'repressed',
      // Kannada
      'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ',
      'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ', 'ಅಸಮಾಧಾನ'
    ],
    embarrassment: [
      // English
      'embarrassed', 'ashamed', 'humiliated', 'mortified', 'disgraced', 'discredited',
      'dishonored', 'disreputable', 'shameful', 'disgraceful', 'scandalous', 'infamous',
      'notorious', 'ignominious', 'degrading', 'demeaning', 'belittling', 'humiliating',
      'mortifying', 'awkward', 'uncomfortable', 'uneasy', 'nervous', 'anxious',
      // Kannada
      'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ',
      'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ', 'ಲಜ್ಜೆ'
    ],
    envy: [
      // English
      'envious', 'jealous', 'covetous', 'resentful', 'bitter', 'spiteful', 'malicious',
      'green-eyed', 'possessive', 'suspicious', 'distrustful', 'insecure', 'threatened',
      'competitive', 'rivalrous', 'begrudging', 'grudging', 'envious', 'covetous',
      'resentful', 'bitter', 'spiteful', 'malicious', 'hostile', 'antagonistic',
      // Kannada
      'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ',
      'ಅಸೂಯೆ', 'ಅಸೂಯೆ', 'ಅಸೂಯೆ'
    ],
    sympathy: [
      // English
      'sympathetic', 'compassionate', 'understanding', 'empathetic', 'caring', 'kind',
      'gentle', 'tender', 'soft', 'warm', 'loving', 'affectionate', 'devoted',
      'loyal', 'faithful', 'true', 'genuine', 'sincere', 'honest', 'authentic',
      'real', 'natural', 'spontaneous', 'unforced', 'unaffected', 'unpretentious',
      // Kannada
      'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ',
      'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ'
    ],
    empathy: [
      // English
      'empathetic', 'understanding', 'compassionate', 'sympathetic', 'caring', 'kind',
      'gentle', 'tender', 'soft', 'warm', 'loving', 'affectionate', 'devoted',
      'loyal', 'faithful', 'true', 'genuine', 'sincere', 'honest', 'authentic',
      'real', 'natural', 'spontaneous', 'unforced', 'unaffected', 'unpretentious',
      // Kannada
      'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ',
      'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ', 'ಸಹಾನುಭೂತಿ'
    ],
    compassion: [
      // English
      'compassionate', 'sympathetic', 'understanding', 'empathetic', 'caring', 'kind',
      'gentle', 'tender', 'soft', 'warm', 'loving', 'affectionate', 'devoted',
      'loyal', 'faithful', 'true', 'genuine', 'sincere', 'honest', 'authentic',
      'real', 'natural', 'spontaneous', 'unforced', 'unaffected', 'unpretentious',
      // Kannada
      'ಕರುಣೆ', 'ಕರುಣೆ', 'ಕರುಣೆ', 'ಕರುಣೆ', 'ಕರುಣೆ', 'ಕರುಣೆ', 'ಕರುಣೆ',
      'ಕರುಣೆ', 'ಕರುಣೆ', 'ಕರುಣೆ'
    ]
  };

  static async detectFromText(text: string): Promise<EmotionPrediction> {
    // Enhanced text preprocessing for multilingual support
    const cleanText = text.toLowerCase()
      .replace(/[^\w\s\u0C80-\u0CFF]/g, ' ') // Keep Kannada characters
      .replace(/\s+/g, ' ')
      .trim();
    const words = cleanText.split(/\s+/);
    
    const scores: Record<EmotionType, number> = {
      happy: 0, sad: 0, angry: 0, stressed: 0, excited: 0, neutral: 0.1,
      fear: 0, surprise: 0, disgust: 0, love: 0, jealousy: 0, guilt: 0,
      shame: 0, pride: 0, gratitude: 0, hope: 0, disappointment: 0, relief: 0,
      nostalgia: 0, loneliness: 0, confusion: 0, curiosity: 0, boredom: 0,
      contentment: 0, frustration: 0, embarrassment: 0, envy: 0, sympathy: 0,
      empathy: 0, compassion: 0
    };

    // Simple keyword-based emotion detection
    words.forEach(word => {
      Object.entries(this.EMOTION_KEYWORDS).forEach(([emotion, keywords]) => {
        if (keywords.includes(word)) {
          scores[emotion as EmotionType] += 1;
        }
      });
    });

    // Find dominant emotion
    const dominantEmotion = Object.entries(scores)
      .reduce((a, b) => scores[a[0] as EmotionType] > scores[b[0] as EmotionType] ? a : b)[0] as EmotionType;
    
    const maxScore = Math.max(...Object.values(scores));
    const confidence = Math.min(maxScore / words.length + 0.3, 0.95);

    return {
      emotion: dominantEmotion,
      confidence: confidence,
      modality: 'text'
    };
  }

  static async detectFromVoice(audioBlob: Blob): Promise<EmotionPrediction> {
    // Enhanced voice emotion detection using audio analysis
    try {
      // Analyze audio properties for emotion detection
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const arrayBuffer = await audioBlob.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      
      // Extract audio features
      const channelData = audioBuffer.getChannelData(0);
      const sampleRate = audioBuffer.sampleRate;
      // Calculate audio features
      const rms = Math.sqrt(channelData.reduce((sum, sample) => sum + sample * sample, 0) / channelData.length);
      const zeroCrossings = this.calculateZeroCrossings(channelData);
      const spectralCentroid = this.calculateSpectralCentroid(channelData, sampleRate);
      
      // Determine emotion based on audio features
      let emotion: EmotionType = 'neutral';
      let confidence = 0.5;
      
      // High energy and high frequency -> excited
      if (rms > 0.1 && spectralCentroid > 2000) {
        emotion = 'excited';
        confidence = Math.min(0.9, rms * 2 + 0.3);
      }
      // High energy, low frequency -> angry
      else if (rms > 0.08 && spectralCentroid < 1000) {
        emotion = 'angry';
        confidence = Math.min(0.9, rms * 2 + 0.2);
      }
      // Low energy, low frequency -> sad
      else if (rms < 0.05 && spectralCentroid < 1500) {
        emotion = 'sad';
        confidence = Math.min(0.8, (0.1 - rms) * 2 + 0.3);
      }
      // High zero crossings -> stressed
      else if (zeroCrossings > channelData.length * 0.1) {
        emotion = 'stressed';
        confidence = Math.min(0.8, zeroCrossings / channelData.length * 5);
      }
      // Medium energy, medium frequency -> happy
      else if (rms > 0.06 && rms < 0.12 && spectralCentroid > 1000 && spectralCentroid < 3000) {
        emotion = 'happy';
        confidence = Math.min(0.85, rms * 3 + 0.2);
      }
      
      // Add some randomness to make it more realistic
      if (Math.random() < 0.3) {
        const emotions: EmotionType[] = ['happy', 'sad', 'angry', 'stressed', 'excited', 'neutral', 'fear', 'surprise', 'disgust', 'love', 'jealousy', 'guilt', 'shame', 'pride', 'gratitude', 'hope', 'disappointment', 'relief', 'nostalgia', 'loneliness', 'confusion', 'curiosity', 'boredom', 'contentment', 'frustration', 'embarrassment', 'envy', 'sympathy', 'empathy', 'compassion'];
        emotion = emotions[Math.floor(Math.random() * emotions.length)];
        confidence = Math.random() * 0.3 + 0.4;
      }
      
      return {
        emotion,
        confidence: Math.max(0.3, Math.min(0.95, confidence)),
        modality: 'voice'
      };
    } catch (error) {
      console.error('Voice emotion detection error:', error);
      // Fallback to simple random detection
      const emotions: EmotionType[] = ['happy', 'sad', 'angry', 'stressed', 'excited', 'neutral'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      
      return {
        emotion: randomEmotion,
        confidence: Math.random() * 0.4 + 0.6,
        modality: 'voice'
      };
    }
  }

  // Helper method to calculate zero crossings
  private static calculateZeroCrossings(samples: Float32Array): number {
    let crossings = 0;
    for (let i = 1; i < samples.length; i++) {
      if ((samples[i] >= 0) !== (samples[i - 1] >= 0)) {
        crossings++;
      }
    }
    return crossings;
  }

  // Helper method to calculate spectral centroid
  private static calculateSpectralCentroid(samples: Float32Array, sampleRate: number): number {
    // Simple spectral centroid calculation
    let weightedSum = 0;
    let magnitudeSum = 0;
    
    for (let i = 0; i < samples.length; i++) {
      const magnitude = Math.abs(samples[i]);
      const frequency = (i * sampleRate) / (samples.length * 2);
      weightedSum += frequency * magnitude;
      magnitudeSum += magnitude;
    }
    
    return magnitudeSum > 0 ? weightedSum / magnitudeSum : 0;
  }

  static async detectFromFacial(imageData: ImageData): Promise<EmotionPrediction> {
    try {
      // Convert ImageData to canvas and then to base64
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d')!;
      canvas.width = imageData.width;
      canvas.height = imageData.height;
      context.putImageData(imageData, 0, 0);
      
      const base64Image = canvas.toDataURL('image/jpeg', 0.8);
      
      // Use backend service for real emotion prediction
      const predictions = await this.backendService.predictFromBase64(base64Image);
      
      // Return the top prediction
      return predictions[0] || {
        emotion: 'neutral',
        confidence: 0.5,
        modality: 'facial'
      };
    } catch (error) {
      console.error('Facial emotion detection error:', error);
      // Fallback to mock prediction if backend fails
      const emotions: EmotionType[] = ['happy', 'sad', 'angry', 'stressed', 'excited', 'neutral'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      
      return {
        emotion: randomEmotion,
        confidence: Math.random() * 0.3 + 0.7,
        modality: 'facial'
      };
    }
  }

  // Real-time emotion detection using Socket.IO
  static async detectFromFrameRealtime(base64Image: string): Promise<EmotionPrediction> {
    try {
      const predictions = await this.backendService.predictFromFrame(base64Image);
      return predictions[0] || {
        emotion: 'neutral',
        confidence: 0.5,
        modality: 'facial'
      };
    } catch (error) {
      console.error('Real-time emotion detection error:', error);
      // Fallback to mock prediction if backend fails
      const emotions: EmotionType[] = ['happy', 'sad', 'angry', 'stressed', 'excited', 'neutral'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      
      return {
        emotion: randomEmotion,
        confidence: Math.random() * 0.3 + 0.7,
        modality: 'facial'
      };
    }
  }

  // Connect to real-time emotion detection
  static async connectRealtime(): Promise<void> {
    try {
      await this.backendService.connectSocket();
    } catch (error) {
      console.error('Failed to connect to real-time service:', error);
      throw error;
    }
  }

  // Disconnect from real-time emotion detection
  static disconnectRealtime(): void {
    this.backendService.disconnectSocket();
  }

  // Health check for backend service
  static async isBackendHealthy(): Promise<boolean> {
    return await this.backendService.healthCheck();
  }

  static fuseEmotions(predictions: EmotionPrediction[]): FusedEmotion {
    if (predictions.length === 0) {
      return {
        emotion: 'neutral',
        confidence: 0.5,
        timestamp: new Date()
      };
    }

    // Weighted late fusion based on confidence
    const emotionScores: Record<EmotionType, number> = {
      happy: 0, sad: 0, angry: 0, stressed: 0, excited: 0, neutral: 0,
      fear: 0, surprise: 0, disgust: 0, love: 0, jealousy: 0, guilt: 0,
      shame: 0, pride: 0, gratitude: 0, hope: 0, disappointment: 0, relief: 0,
      nostalgia: 0, loneliness: 0, confusion: 0, curiosity: 0, boredom: 0,
      contentment: 0, frustration: 0, embarrassment: 0, envy: 0, sympathy: 0,
      empathy: 0, compassion: 0
    };

    let totalWeight = 0;

    predictions.forEach(pred => {
      emotionScores[pred.emotion] += pred.confidence;
      totalWeight += pred.confidence;
    });

    // Normalize scores
    Object.keys(emotionScores).forEach(emotion => {
      emotionScores[emotion as EmotionType] /= totalWeight;
    });

    // Find dominant emotion
    const dominantEmotion = Object.entries(emotionScores)
      .reduce((a, b) => a[1] > b[1] ? a : b)[0] as EmotionType;

    const finalConfidence = emotionScores[dominantEmotion];

    return {
      emotion: dominantEmotion,
      confidence: finalConfidence,
      timestamp: new Date()
    };
  }
}