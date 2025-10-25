export type Language = 'en' | 'kn';

export const translations = {
  en: {
    // App Title & Branding
    appName: 'EQ Sense',
    tagline: 'Understanding the Feelings',
    subtitle: 'Because every feeling deserves to be understood',
    
    // Authentication
    welcomeBack: 'Welcome Back',
    joinEqSense: 'Join EQ Sense',
    signInSubtitle: 'Sign in to continue your emotional journey',
    signUpSubtitle: 'Start understanding your feelings today',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    password: 'Password',
    genderOptional: 'Gender (Optional)',
    ageOptional: 'Age (Optional)',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    signIn: 'Sign In',
    createAccount: 'Create Account',
    signingIn: 'Signing In...',
    creatingAccount: 'Creating Account...',
    noAccount: "Don't have an account? Sign up",
    hasAccount: 'Already have an account? Sign in',
    
    // Header
    welcomeUser: 'Welcome',
    howIsYourMood: 'How is your mood today?',
    logout: 'Logout',
    
    // Navigation Tabs
    emotionDetection: 'Emotion Detection',
    suggestions: 'Suggestions',
    books: 'Books',
    meTimee: 'Me Timee',
    aiAssistant: 'AI Assistant',
    
    // Emotion Detection
    textAnalysis: 'Text Analysis',
    voiceAnalysis: 'Voice Analysis',
    facialAnalysis: 'Facial Analysis',
    textPlaceholder: 'How are you feeling today? Describe your emotions...',
    voicePlaceholder: 'Describe your feelings in your own words...',
    analyzeText: 'Analyze Text',
    startRecording: 'Start Recording',
    stopRecording: 'Stop Recording',
    recordingInProgress: 'Recording in progress...',
    activateCamera: 'Activate Camera',
    stopCamera: 'Stop Camera',
    captureEmotion: 'Capture Emotion',
    individualPredictions: 'Individual Predictions',
    finalEmotion: 'Final Emotion',
    confidence: 'Confidence',
    resetAnalysis: 'Reset Analysis',
    analyzing: 'Analyzing...',
    
    // Emotions
    happy: 'Happy',
    sad: 'Sad',
    angry: 'Angry',
    stressed: 'Stressed',
    excited: 'Excited',
    neutral: 'Neutral',
    
    // Suggestions
    personalizedSuggestions: 'Personalized Suggestions',
    basedOnEmotion: 'Based on your {emotion} emotion',
    readyForSuggestions: 'Ready for Suggestions',
    analyzeEmotionsFirst: 'Analyze your emotions using text, voice, or facial recognition to get personalized suggestions.',
    
    // Books
    recommendedBooks: 'Recommended Books',
    perfectReads: 'Perfect reads for when you\'re feeling {emotion}',
    greatBooksExplore: 'Great books to explore and understand emotions',
    readingPowerful: 'Reading can be a powerful tool for emotional growth and understanding. These books are selected to help you navigate your current emotional state.',
    
    // Journal
    meTimeeJournal: 'Me Timee Journal',
    personalSpace: 'Your personal space for thoughts and feelings',
    journalPlaceholder: 'How are you feeling today? What\'s on your mind? Share your thoughts...',
    analyzingEmotion: 'Analyzing emotion...',
    saveEntry: 'Save Entry',
    saving: 'Saving...',
    noJournalEntries: 'No journal entries yet.',
    startWriting: 'Start writing to track your emotional journey!',
    deleteEntry: 'Delete entry',
    journalSafeSpace: 'Your journal is a safe space for self-reflection. Each entry helps you understand your emotional patterns and growth over time.',
    
    // Chatbot
    eqAssistant: 'EQ Assistant',
    emotionalSupport: 'Your emotional support companion',
    online: 'Online',
    chatPlaceholder: 'Share your thoughts and feelings...',
    aiPoweredSupport: 'AI-powered emotional support - always here to listen',
    
    // Quick responses for chatbot
    howHasYourDay: 'How has your day been emotionally?',
    oneThingGrateful: 'What\'s one thing you\'re grateful for today?',
    anythingOnMind: 'Is there anything on your mind that you\'d like to talk through?',
    takingCareWellbeing: 'How are you taking care of your emotional wellbeing lately?',
    bringingJoy: 'What\'s been bringing you joy recently?',
    
    // Toast messages
    accountCreated: 'Account created successfully!',
    loggedIn: 'Logged in successfully!',
    loggedOut: 'Logged out successfully',
    profileUpdated: 'Profile updated successfully!',
    textAnalyzed: 'Text emotion analyzed successfully!',
    voiceAnalyzed: 'Voice emotion analyzed successfully!',
    facialAnalyzed: 'Facial emotion analyzed successfully!',
    journalSaved: 'Journal entry saved successfully!',
    entryDeleted: 'Entry deleted successfully',
    recordingStarted: 'Recording started... Speak now!',
    recordingStopped: 'Recording stopped. Analyzing...',
    cameraActivated: 'Camera activated! Position yourself in the frame.',
    
    // Error messages
    enterText: 'Please enter some text to analyze',
    activateCameraFirst: 'Please activate the camera first',
    failedAnalyzeText: 'Failed to analyze text emotion',
    failedAnalyzeVoice: 'Failed to analyze voice emotion',
    failedAnalyzeFacial: 'Failed to analyze facial emotion',
    failedAccessMicrophone: 'Failed to access microphone',
    failedAccessCamera: 'Failed to access camera',
    failedSaveEntry: 'Failed to save journal entry',
    failedDeleteEntry: 'Failed to delete entry',
    failedLoadOfflineData: 'Failed to load data while offline. Please check your connection.',
    failedLoadData: 'Failed to load user data. Please try again.',
    
    // Language selector
    selectLanguage: 'Select Language',
    english: 'English',
    kannada: 'ಕನ್ನಡ'
  },
  
  kn: {
    // App Title & Branding
    appName: 'ಇಕ್ಯೂ ಸೆನ್ಸ್',
    tagline: 'ಭಾವನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    subtitle: 'ಏಕೆಂದರೆ ಪ್ರತಿ ಭಾವನೆಯು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಅರ್ಹವಾಗಿದೆ',
    
    // Authentication
    welcomeBack: 'ಮರಳಿ ಸ್ವಾಗತ',
    joinEqSense: 'ಇಕ್ಯೂ ಸೆನ್ಸ್‌ಗೆ ಸೇರಿ',
    signInSubtitle: 'ನಿಮ್ಮ ಭಾವನಾತ್ಮಕ ಪ್ರಯಾಣವನ್ನು ಮುಂದುವರಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ',
    signUpSubtitle: 'ಇಂದೇ ನಿಮ್ಮ ಭಾವನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಪ್ರಾರಂಭಿಸಿ',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    emailAddress: 'ಇಮೇಲ್ ವಿಳಾಸ',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    genderOptional: 'ಲಿಂಗ (ಐಚ್ಛಿಕ)',
    ageOptional: 'ವಯಸ್ಸು (ಐಚ್ಛಿಕ)',
    male: 'ಪುರುಷ',
    female: 'ಮಹಿಳೆ',
    other: 'ಇತರೆ',
    signIn: 'ಸೈನ್ ಇನ್',
    createAccount: 'ಖಾತೆ ರಚಿಸಿ',
    signingIn: 'ಸೈನ್ ಇನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    creatingAccount: 'ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...',
    noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ? ಸೈನ್ ಅಪ್ ಮಾಡಿ',
    hasAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ಸೈನ್ ಇನ್ ಮಾಡಿ',
    
    // Header
    welcomeUser: 'ಸ್ವಾಗತ',
    howIsYourMood: 'ಇಂದು ನಿಮ್ಮ ಮೂಡ್ ಹೇಗಿದೆ?',
    logout: 'ಲಾಗ್ ಔಟ್',
    
    // Navigation Tabs
    emotionDetection: 'ಭಾವನೆ ಪತ್ತೆ',
    suggestions: 'ಸಲಹೆಗಳು',
    books: 'ಪುಸ್ತಕಗಳು',
    meTimee: 'ನನ್ನ ಸಮಯ',
    aiAssistant: 'ಎಐ ಸಹಾಯಕ',
    
    // Emotion Detection
    textAnalysis: 'ಪಠ್ಯ ವಿಶ್ಲೇಷಣೆ',
    voiceAnalysis: 'ಧ್ವನಿ ವಿಶ್ಲೇಷಣೆ',
    facialAnalysis: 'ಮುಖದ ವಿಶ್ಲೇಷಣೆ',
    textPlaceholder: 'ಇಂದು ನೀವು ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ? ನಿಮ್ಮ ಭಾವನೆಗಳನ್ನು ವಿವರಿಸಿ...',
    voicePlaceholder: 'ನಿಮ್ಮ ಭಾವನೆಗಳನ್ನು ನಿಮ್ಮ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸಿ...',
    analyzeText: 'ಪಠ್ಯ ವಿಶ್ಲೇಷಿಸಿ',
    startRecording: 'ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ',
    stopRecording: 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ',
    recordingInProgress: 'ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಗತಿಯಲ್ಲಿದೆ...',
    activateCamera: 'ಕ್ಯಾಮೆರಾ ಸಕ್ರಿಯಗೊಳಿಸಿ',
    stopCamera: 'ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಿ',
    captureEmotion: 'ಭಾವನೆ ಸೆರೆಹಿಡಿಯಿರಿ',
    individualPredictions: 'ವೈಯಕ್ತಿಕ ಮುನ್ಸೂಚನೆಗಳು',
    finalEmotion: 'ಅಂತಿಮ ಭಾವನೆ',
    confidence: 'ವಿಶ್ವಾಸ',
    resetAnalysis: 'ವಿಶ್ಲೇಷಣೆ ಮರುಹೊಂದಿಸಿ',
    analyzing: 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    
    // Emotions
    happy: 'ಸಂತೋಷ',
    sad: 'ದುಃಖ',
    angry: 'ಕೋಪ',
    stressed: 'ಒತ್ತಡ',
    excited: 'ಉತ್ಸಾಹ',
    neutral: 'ತಟಸ್ಥ',
    
    // Suggestions
    personalizedSuggestions: 'ವೈಯಕ್ತಿಕ ಸಲಹೆಗಳು',
    basedOnEmotion: 'ನಿಮ್ಮ {emotion} ಭಾವನೆಯ ಆಧಾರದ ಮೇಲೆ',
    readyForSuggestions: 'ಸಲಹೆಗಳಿಗೆ ಸಿದ್ಧ',
    analyzeEmotionsFirst: 'ವೈಯಕ್ತಿಕ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಲು ಪಠ್ಯ, ಧ್ವನಿ ಅಥವಾ ಮುಖದ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಬಳಸಿಕೊಂಡು ನಿಮ್ಮ ಭಾವನೆಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ.',
    
    // Books
    recommendedBooks: 'ಶಿಫಾರಸು ಮಾಡಿದ ಪುಸ್ತಕಗಳು',
    perfectReads: 'ನೀವು {emotion} ಅನುಭವಿಸುತ್ತಿರುವಾಗ ಓದಲು ಪರಿಪೂರ್ಣ ಪುಸ್ತಕಗಳು',
    greatBooksExplore: 'ಭಾವನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಲು ಮತ್ತು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಉತ್ತಮ ಪುಸ್ತಕಗಳು',
    readingPowerful: 'ಓದುವಿಕೆಯು ಭಾವನಾತ್ಮಕ ಬೆಳವಣಿಗೆ ಮತ್ತು ತಿಳುವಳಿಕೆಗೆ ಶಕ್ತಿಯುತ ಸಾಧನವಾಗಿದೆ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಭಾವನಾತ್ಮಕ ಸ್ಥಿತಿಯನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡಲು ಸಹಾಯ ಮಾಡಲು ಈ ಪುಸ್ತಕಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ.',
    
    // Journal
    meTimeeJournal: 'ನನ್ನ ಸಮಯ ಜರ್ನಲ್',
    personalSpace: 'ನಿಮ್ಮ ಆಲೋಚನೆಗಳು ಮತ್ತು ಭಾವನೆಗಳಿಗೆ ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಸ್ಥಳ',
    journalPlaceholder: 'ಇಂದು ನೀವು ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ? ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಏನಿದೆ? ನಿಮ್ಮ ಆಲೋಚನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ...',
    analyzingEmotion: 'ಭಾವನೆ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    saveEntry: 'ನಮೂದು ಉಳಿಸಿ',
    saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    noJournalEntries: 'ಇನ್ನೂ ಯಾವುದೇ ಜರ್ನಲ್ ನಮೂದುಗಳಿಲ್ಲ.',
    startWriting: 'ನಿಮ್ಮ ಭಾವನಾತ್ಮಕ ಪ್ರಯಾಣವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಬರೆಯಲು ಪ್ರಾರಂಭಿಸಿ!',
    deleteEntry: 'ನಮೂದು ಅಳಿಸಿ',
    journalSafeSpace: 'ನಿಮ್ಮ ಜರ್ನಲ್ ಸ್ವಯಂ-ಪ್ರತಿಬಿಂಬಕ್ಕಾಗಿ ಸುರಕ್ಷಿತ ಸ್ಥಳವಾಗಿದೆ. ಪ್ರತಿ ನಮೂದು ಕಾಲಾನಂತರದಲ್ಲಿ ನಿಮ್ಮ ಭಾವನಾತ್ಮಕ ಮಾದರಿಗಳು ಮತ್ತು ಬೆಳವಣಿಗೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    
    // Chatbot
    eqAssistant: 'ಇಕ್ಯೂ ಸಹಾಯಕ',
    emotionalSupport: 'ನಿಮ್ಮ ಭಾವನಾತ್ಮಕ ಬೆಂಬಲ ಸಹಚರ',
    online: 'ಆನ್‌ಲೈನ್',
    chatPlaceholder: 'ನಿಮ್ಮ ಆಲೋಚನೆಗಳು ಮತ್ತು ಭಾವನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ...',
    aiPoweredSupport: 'ಎಐ-ಚಾಲಿತ ಭಾವನಾತ್ಮಕ ಬೆಂಬಲ - ಯಾವಾಗಲೂ ಕೇಳಲು ಇಲ್ಲಿದೆ',
    
    // Quick responses for chatbot
    howHasYourDay: 'ನಿಮ್ಮ ದಿನ ಭಾವನಾತ್ಮಕವಾಗಿ ಹೇಗಿತ್ತು?',
    oneThingGrateful: 'ಇಂದು ನೀವು ಕೃತಜ್ಞರಾಗಿರುವ ಒಂದು ವಿಷಯ ಯಾವುದು?',
    anythingOnMind: 'ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಏನಾದರೂ ಇದೆಯೇ ಅದನ್ನು ನೀವು ಚರ್ಚಿಸಲು ಬಯಸುತ್ತೀರಾ?',
    takingCareWellbeing: 'ಇತ್ತೀಚೆಗೆ ನೀವು ನಿಮ್ಮ ಭಾವನಾತ್ಮಕ ಯೋಗಕ್ಷೇಮವನ್ನು ಹೇಗೆ ನೋಡಿಕೊಳ್ಳುತ್ತಿದ್ದೀರಿ?',
    bringingJoy: 'ಇತ್ತೀಚೆಗೆ ನಿಮಗೆ ಸಂತೋಷವನ್ನು ತರುತ್ತಿರುವುದು ಯಾವುದು?',
    
    // Toast messages
    accountCreated: 'ಖಾತೆ ಯಶಸ್ವಿಯಾಗಿ ರಚಿಸಲಾಗಿದೆ!',
    loggedIn: 'ಯಶಸ್ವಿಯಾಗಿ ಲಾಗ್ ಇನ್ ಆಗಿದೆ!',
    loggedOut: 'ಯಶಸ್ವಿಯಾಗಿ ಲಾಗ್ ಔಟ್ ಆಗಿದೆ',
    profileUpdated: 'ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ!',
    textAnalyzed: 'ಪಠ್ಯ ಭಾವನೆ ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ!',
    voiceAnalyzed: 'ಧ್ವನಿ ಭಾವನೆ ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ!',
    facialAnalyzed: 'ಮುಖದ ಭಾವನೆ ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ!',
    journalSaved: 'ಜರ್ನಲ್ ನಮೂದು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!',
    entryDeleted: 'ನಮೂದು ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ',
    recordingStarted: 'ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭವಾಗಿದೆ... ಈಗ ಮಾತನಾಡಿ!',
    recordingStopped: 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ. ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    cameraActivated: 'ಕ್ಯಾಮೆರಾ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ! ಫ್ರೇಮ್‌ನಲ್ಲಿ ನಿಮ್ಮನ್ನು ಇರಿಸಿಕೊಳ್ಳಿ.',
    
    // Error messages
    enterText: 'ದಯವಿಟ್ಟು ವಿಶ್ಲೇಷಿಸಲು ಕೆಲವು ಪಠ್ಯವನ್ನು ನಮೂದಿಸಿ',
    activateCameraFirst: 'ದಯವಿಟ್ಟು ಮೊದಲು ಕ್ಯಾಮೆರಾವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ',
    failedAnalyzeText: 'ಪಠ್ಯ ಭಾವನೆ ವಿಶ್ಲೇಷಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedAnalyzeVoice: 'ಧ್ವನಿ ಭಾವನೆ ವಿಶ್ಲೇಷಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedAnalyzeFacial: 'ಮುಖದ ಭಾವನೆ ವಿಶ್ಲೇಷಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedAccessMicrophone: 'ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedAccessCamera: 'ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedSaveEntry: 'ಜರ್ನಲ್ ನಮೂದು ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedDeleteEntry: 'ನಮೂದು ಅಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedLoadOfflineData: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿರುವಾಗ ಡೇಟಾ ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ.',
    failedLoadData: 'ಬಳಕೆದಾರ ಡೇಟಾ ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    
    // Language selector
    selectLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
    english: 'English',
    kannada: 'ಕನ್ನಡ'
  }
};

export const getTranslation = (language: Language, key: string, params?: Record<string, string>): string => {
  let translation = translations[language][key as keyof typeof translations[typeof language]] || key;
  
  if (params) {
    Object.entries(params).forEach(([param, value]) => {
      translation = translation.replace(`{${param}}`, value);
    });
  }
  
  return translation;
};