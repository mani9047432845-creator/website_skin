import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const chatbotResponses = {
  en: {
    greeting: "Hello! I'm your medical assistant. I can help you with skin care questions, symptoms, and general dermatology information. How can I assist you today?",
    skincare: "For healthy skin, maintain a regular cleansing routine, use sunscreen daily (SPF 30+), stay hydrated, and moisturize regularly. Avoid harsh chemicals and get adequate sleep.",
    symptoms: "Common skin symptoms include redness, itching, rashes, bumps, or changes in mole appearance. If you notice persistent changes, unusual growths, or bleeding lesions, please consult a dermatologist immediately.",
    prevention: "Prevent skin issues by protecting yourself from sun exposure, maintaining good hygiene, avoiding known allergens, eating a balanced diet rich in vitamins, and managing stress effectively.",
    default: "I understand you have questions about skin health. For specific medical conditions or personalized advice, please consult with a qualified dermatologist. I can provide general information about skin care, common symptoms, and prevention tips.",
  },
  ta: {
    greeting: "வணக்கம்! நான் உங்கள் மருத்துவ உதவியாளர். தோல் பராமரிப்பு கேள்விகள், அறிகுறிகள் மற்றும் பொதுவான தோல் மருத்துவ தகவல்களில் உங்களுக்கு உதவ முடியும். இன்று நான் எவ்வாறு உதவ முடியும்?",
    skincare: "ஆரோக்கியமான தோலுக்கு, வழக்கமான சுத்தம் செய்யும் வழக்கத்தை பராமரிக்கவும், தினமும் சூரிய காப்பு (SPF 30+) பயன்படுத்தவும், நீர்ச்சத்து பெறவும், மற்றும் வழக்கமாக ஈரப்பதமாக்கவும். கடுமையான இரசாயனங்களைத் தவிர்க்கவும் மற்றும் போதுமான தூக்கம் பெறவும்.",
    symptoms: "பொதுவான தோல் அறிகுறிகளில் சிவப்பு, அரிப்பு, தடிப்புகள், கொப்புளங்கள் அல்லது மச்ச தோற்றத்தில் மாற்றங்கள் அடங்கும். நீடித்த மாற்றங்கள், அசாதாரண வளர்ச்சிகள் அல்லது இரத்தப்போக்கு புண்களை நீங்கள் கவனித்தால், உடனடியாக தோல் மருத்துவரை அணுகவும்.",
    prevention: "சூரிய ஒளியில் இருந்து உங்களைப் பாதுகாத்துக்கொள்வது, நல்ல சுகாதாரத்தை பராமரிப்பது, அறியப்பட்ட ஒவ்வாமைகளைத் தவிர்ப்பது, வைட்டமின்கள் நிறைந்த சமச்சீரான உணவை உண்பது மற்றும் மன அழுத்தத்தை திறம்பட நிர்வகிப்பதன் மூலம் தோல் பிரச்சினைகளைத் தடுக்கவும்.",
    default: "தோல் ஆரோக்கியம் பற்றி உங்களுக்கு கேள்விகள் உள்ளன என்பதை நான் புரிந்துகொள்கிறேன். குறிப்பிட்ட மருத்துவ நிலைமைகள் அல்லது தனிப்பயன் ஆலோசனைக்கு, தயவுசெய்து தகுதிவாய்ந்த தோல் மருத்துவரை அணுகவும். தோல் பராமரிப்பு, பொதுவான அறிகுறிகள் மற்றும் தடுப்பு குறிப்புகள் பற்றிய பொதுவான தகவல்களை என்னால் வழங்க முடியும்.",
  },
};

export function MedicalChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const { language, t } = useLanguage();

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);

    // Generate response based on keywords
    const lowerInput = input.toLowerCase();
    let response = chatbotResponses[language].default;

    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('வணக்கம்')) {
      response = chatbotResponses[language].greeting;
    } else if (lowerInput.includes('skincare') || lowerInput.includes('care') || lowerInput.includes('பராமரிப்பு')) {
      response = chatbotResponses[language].skincare;
    } else if (lowerInput.includes('symptom') || lowerInput.includes('அறிகுறி')) {
      response = chatbotResponses[language].symptoms;
    } else if (lowerInput.includes('prevent') || lowerInput.includes('தடுப்பு')) {
      response = chatbotResponses[language].prevention;
    }

    setTimeout(() => {
      const assistantMessage: Message = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
    }, 500);

    setInput('');
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 p-4 medical-gradient rounded-full shadow-2xl hover:scale-110 transition-transform z-50"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] glass-card rounded-2xl shadow-2xl flex flex-col z-50">
          {/* Header */}
          <div className="p-4 medical-gradient rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-white" />
              <h3 className="text-white font-semibold">{t('chatbot.title')}</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 text-sm mt-8">
                <p>{chatbotResponses[language].greeting}</p>
                <p className="mt-4 text-xs text-gray-400">{t('chatbot.disclaimer')}</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('chatbot.placeholder')}
                className="flex-1"
              />
              <Button onClick={handleSend} className="medical-gradient">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
