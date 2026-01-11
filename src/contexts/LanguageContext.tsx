import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '@/types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.name': 'Full Name',
    'auth.age': 'Age',
    'auth.phone': 'Phone Number',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.role': 'I am a',
    'auth.patient': 'Patient',
    'auth.doctor': 'Doctor',
    'auth.signIn': 'Sign In',
    'auth.signUp': 'Sign Up',
    'auth.haveAccount': 'Already have an account?',
    'auth.noAccount': "Don't have an account?",
    'auth.loggingIn': 'Logging in...',
    'auth.registering': 'Registering...',
    
    // Dashboard
    'dashboard.welcome': 'Welcome',
    'dashboard.patient': 'Patient Dashboard',
    'dashboard.doctor': 'Doctor Dashboard',
    'dashboard.logout': 'Logout',
    'dashboard.uploadNew': 'Upload New Image',
    'dashboard.myPredictions': 'My Analysis History',
    'dashboard.allPredictions': 'All Patient Predictions',
    'dashboard.pendingVerification': 'Pending Verification',
    
    // Upload
    'upload.title': 'Upload Skin Image',
    'upload.dragDrop': 'Drag and drop or click to upload',
    'upload.formats': 'Supported: JPG, PNG (Max 10MB)',
    'upload.analyzing': 'Analyzing image...',
    'upload.analyze': 'Analyze Image',
    'upload.validation.failed': 'Image Validation Failed',
    'upload.validation.success': 'Image validated successfully',
    
    // Predictions
    'prediction.benign': 'Benign',
    'prediction.malignant': 'Malignant',
    'prediction.normal': 'Normal',
    'prediction.confidence': 'Confidence Score',
    'prediction.verified': 'Doctor Verified',
    'prediction.pending': 'Pending Verification',
    'prediction.originalImage': 'Original Image',
    'prediction.heatmapAnalysis': 'AI Heatmap Analysis',
    'prediction.guidance': 'Medical Guidance',
    'prediction.doctorRemarks': 'Doctor Remarks',
    
    // Guidance Messages
    'guidance.malignant': '⚠️ High-risk skin condition detected. Please consult a dermatologist immediately.',
    'guidance.benign': '🟡 Benign skin condition detected. Medical review is recommended.',
    'guidance.normal': '✅ Normal skin detected. No immediate medical concern.',
    
    // Doctor
    'doctor.verify': 'Verify',
    'doctor.addRemarks': 'Add Remarks',
    'doctor.remarks': 'Remarks',
    'doctor.verifying': 'Verifying...',
    'doctor.patientInfo': 'Patient Information',
    'doctor.predictionDate': 'Prediction Date',
    
    // Chatbot
    'chatbot.title': 'Medical Assistant',
    'chatbot.placeholder': 'Ask about skin care...',
    'chatbot.disclaimer': 'This chatbot provides general information only and is not a replacement for professional medical advice.',
    'chatbot.send': 'Send',
  },
  ta: {
    // Auth
    'auth.login': 'உள்நுழைவு',
    'auth.register': 'பதிவு செய்யவும்',
    'auth.name': 'முழு பெயர்',
    'auth.age': 'வயது',
    'auth.phone': 'தொலைபேசி எண்',
    'auth.email': 'மின்னஞ்சல் முகவரி',
    'auth.password': 'கடவுச்சொல்',
    'auth.role': 'நான் ஒரு',
    'auth.patient': 'நோயாளி',
    'auth.doctor': 'மருத்துவர்',
    'auth.signIn': 'உள்நுழைக',
    'auth.signUp': 'பதிவு செய்க',
    'auth.haveAccount': 'ஏற்கனவே கணக்கு உள்ளதா?',
    'auth.noAccount': 'கணக்கு இல்லையா?',
    'auth.loggingIn': 'உள்நுழைகிறது...',
    'auth.registering': 'பதிவு செய்கிறது...',
    
    // Dashboard
    'dashboard.welcome': 'வரவேற்கிறோம்',
    'dashboard.patient': 'நோயாளி டாஷ்போர்டு',
    'dashboard.doctor': 'மருத்துவர் டாஷ்போர்டு',
    'dashboard.logout': 'வெளியேறு',
    'dashboard.uploadNew': 'புதிய படத்தை பதிவேற்றவும்',
    'dashboard.myPredictions': 'எனது பகுப்பாய்வு வரலாறு',
    'dashboard.allPredictions': 'அனைத்து நோயாளி கணிப்புகள்',
    'dashboard.pendingVerification': 'சரிபார்ப்பு நிலுவையில்',
    
    // Upload
    'upload.title': 'தோல் படத்தை பதிவேற்றவும்',
    'upload.dragDrop': 'இழுத்து விடவும் அல்லது பதிவேற்ற கிளிக் செய்யவும்',
    'upload.formats': 'ஆதரவு: JPG, PNG (அதிகபட்சம் 10MB)',
    'upload.analyzing': 'படத்தை பகுப்பாய்வு செய்கிறது...',
    'upload.analyze': 'படத்தை பகுப்பாய்வு செய்க',
    'upload.validation.failed': 'படம் சரிபார்ப்பு தோல்வியுற்றது',
    'upload.validation.success': 'படம் வெற்றிகரமாக சரிபார்க்கப்பட்டது',
    
    // Predictions
    'prediction.benign': 'தீங்கற்றது',
    'prediction.malignant': 'தீங்கானது',
    'prediction.normal': 'இயல்பானது',
    'prediction.confidence': 'நம்பிக்கை மதிப்பெண்',
    'prediction.verified': 'மருத்துவர் சரிபார்க்கப்பட்டது',
    'prediction.pending': 'சரிபார்ப்பு நிலுவையில்',
    'prediction.originalImage': 'அசல் படம்',
    'prediction.heatmapAnalysis': 'AI ஹீட்மேப் பகுப்பாய்வு',
    'prediction.guidance': 'மருத்துவ வழிகாட்டுதல்',
    'prediction.doctorRemarks': 'மருத்துவர் குறிப்புகள்',
    
    // Guidance Messages
    'guidance.malignant': '⚠️ அதிக ஆபத்து தோல் நிலை கண்டறியப்பட்டது. உடனடியாக தோல் மருத்துவரை அணுகவும்.',
    'guidance.benign': '🟡 தீங்கற்ற தோல் நிலை கண்டறியப்பட்டது. மருத்துவ மதிப்பாய்வு பரிந்துரைக்கப்படுகிறது.',
    'guidance.normal': '✅ இயல்பான தோல் கண்டறியப்பட்டது. உடனடி மருத்துவ கவலை இல்லை.',
    
    // Doctor
    'doctor.verify': 'சரிபார்க்கவும்',
    'doctor.addRemarks': 'குறிப்புகளைச் சேர்க்கவும்',
    'doctor.remarks': 'குறிப்புகள்',
    'doctor.verifying': 'சரிபார்க்கிறது...',
    'doctor.patientInfo': 'நோயாளி தகவல்',
    'doctor.predictionDate': 'கணிப்பு தேதி',
    
    // Chatbot
    'chatbot.title': 'மருத்துவ உதவியாளர்',
    'chatbot.placeholder': 'தோல் பராமரிப்பு பற்றி கேளுங்கள்...',
    'chatbot.disclaimer': 'இந்த சாட்பாட் பொதுவான தகவல்களை மட்டுமே வழங்குகிறது மற்றும் தொழில்முறை மருத்துவ ஆலோசனைக்கு மாற்றாக இல்லை.',
    'chatbot.send': 'அனுப்பு',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
