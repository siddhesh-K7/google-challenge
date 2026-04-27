import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Loader2, Bot } from 'lucide-react';

export default function GeminiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Namaste! I am your Indian Election Assistant. Ask me anything about the election process, voter registration, or polling rules.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: userMessage.content }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, { role: 'assistant', content: data.result || 'Sorry, I couldn\'t understand that.' }]);
    } catch (error) {
      console.error("Error fetching AI response:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Apologies, I encountered an error connecting to the server. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={toggleChat}
        className={`fab-btn ${isOpen ? 'open' : ''}`}
        aria-label={isOpen ? "Close Assistant" : "Open Election Assistant"}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      <div 
        className={`chat-window ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="AI Election Assistant Chat"
      >
        <div className="chat-header">
          <Bot size={24} />
          <div>
            <h3>Election Assistant AI</h3>
            <p>Powered by Google Gemini</p>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`msg-row ${msg.role === 'user' ? 'user' : ''}`}>
              <div className={`msg-bubble ${msg.role}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="msg-row">
              <div className="msg-bubble assistant msg-loading">
                 <Loader2 size={16} className="spinner" />
                 <span>Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <form onSubmit={handleSubmit} className="chat-form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about voter ID, polling..."
              className="chat-input"
              disabled={isLoading}
              aria-label="Message input"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="chat-send-btn"
              aria-label="Send Message"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
