import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Loader2, Bot, Mic, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GeminiAssistant({ userContext, language, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  
  // Set initial welcome message based on language
  useEffect(() => {
    let welcomeText = 'Namaste! I am your Indian Election Assistant. Ask me anything about the election process, voter registration, or polling rules.';
    if (language === 'Hindi') welcomeText = 'नमस्ते! मैं आपका भारतीय चुनाव सहायक हूँ। चुनाव प्रक्रिया या मतदान से जुड़ा कुछ भी पूछें।';
    if (language === 'Marathi') welcomeText = 'नमस्कार! मी तुमचा निवडणूक सहाय्यक आहे. मला काहीही विचारा.';
    if (language === 'Tamil') welcomeText = 'வணக்கம்! நான் உங்கள் தேர்தல் உதவியாளர். என்ன வேண்டுமானாலும் கேளுங்கள்.';
    setMessages([{ role: 'assistant', content: welcomeText }]);
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  // Voice Recognition Setup
  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      
      // Set language for recognition
      const langMap = {
        'English': 'en-IN',
        'Hindi': 'hi-IN',
        'Marathi': 'mr-IN',
        'Tamil': 'ta-IN',
        'Telugu': 'te-IN',
        'Bengali': 'bn-IN'
      };
      recognitionRef.current.lang = langMap[language] || 'en-IN';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, [language]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any current speech
      const utterance = new SpeechSynthesisUtterance(text);
      
      const langMap = {
        'English': 'en-IN',
        'Hindi': 'hi-IN',
        'Marathi': 'mr-IN',
        'Tamil': 'ta-IN'
      };
      utterance.lang = langMap[language] || 'en-IN';
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (isOpen && isSpeaking) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessageContent = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessageContent }]);
    setInput('');
    setIsLoading(true);

    const historyForBackend = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'assistant' : 'user',
      content: msg.content
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: userMessageContent,
          history: historyForBackend,
          context: {
            state: userContext.location,
            age: userContext.age,
            language: language
          }
        }),
      });

      if (!response.ok) throw new Error('Network error');
      const data = await response.json();
      
      let replyText = data.result || 'Sorry, I couldn\'t understand that.';
      
      // Handle navigation action if returned by function calling
      if (data.action && onNavigate) {
         onNavigate(data.action);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: replyText }]);
      speakText(replyText); // Auto-speak response

    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Apologies, I encountered an error. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        id="fab-btn"
        onClick={toggleChat}
        className={`fab-btn focus-ring ${isOpen ? 'open' : ''}`}
        aria-label={isOpen ? "Close Assistant" : "Open Election Assistant"}
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isOpen ? 'close' : 'open'}
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
          >
            {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
          </motion.div>
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            className="chat-window"
            role="dialog"
            aria-label="AI Election Assistant Chat"
          >
            <div className="chat-header">
              <Bot size={24} aria-hidden="true" />
              <div>
                <h3 style={{fontSize: '1.1rem', margin:0}}>Election Assistant AI</h3>
                <p style={{fontSize: '0.85rem', margin:0, opacity:0.9}}>Powered by Gemini • {language}</p>
              </div>
              {isSpeaking && <Volume2 size={20} className="pulse-anim" style={{marginLeft: 'auto'}} aria-label="Assistant is speaking" />}
            </div>

            <div className="chat-messages" aria-live="polite">
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx} 
                  className={`msg-row ${msg.role === 'user' ? 'user' : ''}`}
                >
                  <div className={`msg-bubble ${msg.role}`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="msg-row">
                  <div className="msg-bubble assistant msg-loading" aria-live="polite">
                     <Loader2 size={16} className="spinner" aria-hidden="true" />
                     <span>Thinking...</span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
              <form onSubmit={handleSubmit} className="chat-form" style={{display: 'flex', gap: '0.5rem', padding: '1rem', borderTop: '1px solid var(--border-light)'}}>
                {recognitionRef.current && (
                  <button 
                    type="button" 
                    onClick={toggleListening} 
                    className={`btn-icon focus-ring ${isListening ? 'listening text-red-500' : ''}`}
                    aria-label={isListening ? "Stop listening" : "Start voice input"}
                    style={{ background: isListening ? '#fef2f2' : 'transparent', color: isListening ? '#ef4444' : 'var(--text-muted)', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%' }}
                  >
                    <Mic size={20} />
                  </button>
                )}
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about voter ID..."
                  className="input-field focus-ring"
                  style={{flex: 1, padding: '0.75rem', borderRadius: '2rem'}}
                  disabled={isLoading}
                  aria-label="Message input"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="btn-primary focus-ring"
                  style={{borderRadius: '50%', width: '45px', height: '45px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}
                  aria-label="Send Message"
                >
                  <Send size={18} style={{marginLeft: '-2px'}} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
