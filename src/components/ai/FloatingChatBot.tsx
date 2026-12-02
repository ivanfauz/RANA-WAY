import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ArrowRight, MapPin, Star, X, ChevronDown, MessageCircle, Minimize2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { processMessage } from '../../utils/aiEngine';
import { formatRating } from '../../utils/helpers';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendations?: any[];
  type?: string;
  relatedLinks?: { label: string; path: string }[];
  timestamp: Date;
}

const TypingDots = () => (
  <div className="flex items-center gap-1 px-1 py-1">
    {[0, 150, 300].map((delay) => (
      <div key={delay}
        className="w-2 h-2 bg-maroon/50 rounded-full animate-bounce"
        style={{ animationDelay: `${delay}ms`, animationDuration: '1s' }} />
    ))}
  </div>
);

const FloatingChatBot = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [messages, setMessages] = useState<Message[]>([{
    id: '0',
    role: 'assistant',
    text: t('ai', 'welcomeMessage'),
    timestamp: new Date()
  }]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestedPrompts = [
    t('ai', 'prompt1'),
    t('ai', 'prompt2'),
    t('ai', 'prompt3'),
    t('ai', 'prompt4'),
    t('ai', 'prompt5'),
  ];

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 700 + Math.random() * 500));

    const response = processMessage(text, language as 'id' | 'en');

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      text: response.text,
      recommendations: response.recommendations,
      type: response.type,
      relatedLinks: response.relatedLinks,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);

    if (!isOpen) setUnreadCount(c => c + 1);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const getRecommendationPath = (item: any) => {
    if (item.rooms) return `/hotels/${item.id}`;
    if (item.itinerary) return `/trips/${item.id}`;
    if (item.capacity) return `/mosques`;
    if (item.type === 'restaurant' || item.type === 'food-stall' || item.type === 'snack' || item.type === 'beverage') return `/culinary`;
    if (item.regionId !== undefined && !item.rooms && !item.itinerary && !item.capacity) return `/destinations/${item.id}`;
    return `/explore`;
  };

  const getRecommendationIcon = (item: any) => {
    if (item.rooms) return '🏨';
    if (item.itinerary) return '✈️';
    if (item.capacity) return '🕌';
    if (item.category === 'nature') return '🌿';
    if (item.category === 'culture') return '🏛️';
    if (item.category === 'adventure') return '🧗';
    if (item.type === 'restaurant' || item.type === 'food-stall' || item.type === 'snack') return '🍛';
    return '📍';
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', { hour: '2-digit', minute: '2-digit' });

  // Hide FAB on the AI Assistant page itself (redundant)
  if (location.pathname === '/ai-assistant') return null;

  return (
    <div className="fixed bottom-24 lg:bottom-6 right-5 z-50 flex flex-col items-end gap-3">

      {/* ---- Chat Window ---- */}
      {isOpen && (
        <div
          className="flex flex-col bg-white rounded-2xl shadow-2xl border border-cream-200 overflow-hidden chat-window-enter"
          style={{ width: 'min(380px, calc(100vw - 24px))', height: isMinimized ? 'auto' : '560px', maxHeight: 'calc(100vh - 120px)' }}>

          {/* Header */}
          <div className="flex-shrink-0 bg-charcoal">
            {/* Marawa stripe */}
            <div className="flex h-1">
              <div className="flex-1 bg-maroon" />
              <div className="flex-1 bg-gold" />
              <div className="flex-1 bg-white/20" />
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 bg-gradient-to-br from-maroon to-maroon-700 rounded-xl flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-charcoal" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white text-sm truncate">AI Travel Assistant</span>
                  <span className="text-xs bg-gold/20 text-gold border border-gold/30 px-1.5 py-0.5 rounded-full flex-shrink-0">RANA WAY</span>
                </div>
                <p className="text-cream-400 text-xs">
                  {isLoading
                    ? (language === 'id' ? 'mengetik...' : 'typing...')
                    : '● Online'}
                </p>
              </div>
              {/* Controls */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button onClick={() => setIsMinimized(!isMinimized)}
                  className="w-7 h-7 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 rounded-lg transition-all">
                  {isMinimized ? <Minimize2 size={14} /> : <ChevronDown size={14} />}
                </button>
                <button onClick={() => setIsOpen(false)}
                  className="w-7 h-7 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 rounded-lg transition-all">
                  <X size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Messages area */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto bg-cream-50 px-3 py-4 space-y-3">

                {messages.map((message, idx) => {
                  const isUser = message.role === 'user';
                  const prevSameRole = idx > 0 && messages[idx - 1].role === message.role;

                  return (
                    <div key={message.id}
                      className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>

                      {/* Avatar */}
                      <div className={`flex-shrink-0 mb-1 ${prevSameRole ? 'invisible' : ''}`}>
                        {isUser ? (
                          <div className="w-6 h-6 bg-maroon/20 rounded-full flex items-center justify-center">
                            <User size={12} className="text-maroon" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 bg-maroon rounded-full flex items-center justify-center">
                            <Bot size={12} className="text-white" />
                          </div>
                        )}
                      </div>

                      {/* Bubble */}
                      <div className={`flex flex-col gap-1.5 ${isUser ? 'items-end' : 'items-start'}`}
                        style={{ maxWidth: '82%' }}>
                        {/* Text bubble */}
                        <div className={`relative px-3.5 py-2.5 text-sm leading-relaxed
                          ${isUser
                            ? 'bg-maroon text-white rounded-2xl rounded-br-sm shadow-sm'
                            : 'bg-white text-charcoal rounded-2xl rounded-bl-sm shadow-sm border border-cream-200'
                          }`}>
                          {/* Bubble tail */}
                          {isUser ? (
                            <div className="absolute bottom-0 right-[-5px] w-2.5 h-2.5 bg-maroon"
                              style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }} />
                          ) : (
                            <div className="absolute bottom-0 left-[-5px] w-2.5 h-2.5 bg-white border-l border-b border-cream-200"
                              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />
                          )}
                          <p className="whitespace-pre-line text-xs sm:text-sm">{message.text}</p>
                        </div>

                        {/* Recommendation mini cards */}
                        {!isUser && message.recommendations && message.recommendations.length > 0 && (
                          <div className="w-full space-y-1.5 mt-1">
                            {message.recommendations.slice(0, 4).map((item: any) => (
                              <Link key={item.id} to={getRecommendationPath(item)}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-2 bg-white border border-cream-200 rounded-xl p-2 hover:border-maroon/30 hover:bg-maroon/5 transition-all group">
                                <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 bg-cream-200 flex items-center justify-center">
                                  {item.image
                                    ? <img src={item.image} alt={item.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                    : <span className="text-sm">{getRecommendationIcon(item)}</span>
                                  }
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="text-xs font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{item.name}</div>
                                  {item.region && <div className="text-xs text-gray-600 line-clamp-1">{item.region}</div>}
                                </div>
                                <ArrowRight size={11} className="text-maroon/30 group-hover:text-maroon flex-shrink-0 transition-colors" />
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Quick links */}
                        {!isUser && message.relatedLinks && message.relatedLinks.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {message.relatedLinks.slice(0, 3).map((link) => (
                              <Link key={link.path} to={link.path}
                                onClick={() => setIsOpen(false)}
                                className="text-xs bg-maroon/10 text-maroon px-2.5 py-1 rounded-full hover:bg-maroon hover:text-white transition-all font-medium border border-maroon/20 flex items-center gap-1">
                                {link.label} <ArrowRight size={9} />
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Timestamp */}
                        <div className="text-xs text-gray-600 px-1">{formatTime(message.timestamp)}</div>
                      </div>
                    </div>
                  );
                })}

                {/* Typing indicator */}
                {isLoading && (
                  <div className="flex items-end gap-2 flex-row">
                    <div className="w-6 h-6 bg-maroon rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot size={12} className="text-white" />
                    </div>
                    <div className="bg-white border border-cream-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 shadow-sm relative">
                      <div className="absolute bottom-0 left-[-5px] w-2.5 h-2.5 bg-white border-l border-b border-cream-200"
                        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />
                      <TypingDots />
                    </div>
                  </div>
                )}

                {/* Suggested prompts — only at start */}
                {messages.length === 1 && !isLoading && (
                  <div className="pt-2">
                    <p className="text-xs text-gray-600 text-center mb-2">{t('ai', 'suggestedPrompts')}</p>
                    <div className="space-y-1.5">
                      {suggestedPrompts.map((prompt) => (
                        <button key={prompt} onClick={() => sendMessage(prompt)}
                          className="w-full text-left bg-white border border-cream-200 text-charcoal text-xs px-3 py-2 rounded-xl hover:border-maroon/40 hover:bg-maroon/5 hover:text-maroon transition-all flex items-center gap-2 group">
                          <span className="flex-shrink-0">💬</span>
                          <span className="line-clamp-1 flex-1">{prompt}</span>
                          <ArrowRight size={11} className="text-maroon/20 group-hover:text-maroon flex-shrink-0 transition-colors" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="flex-shrink-0 bg-white border-t border-cream-200 px-3 py-2.5">
                <form onSubmit={handleSubmit}
                  className="flex items-center gap-2 bg-cream-50 rounded-xl border border-cream-300 focus-within:border-maroon focus-within:ring-1 focus-within:ring-maroon/20 transition-all px-3 py-1.5">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder={t('ai', 'typeMessage')}
                    disabled={isLoading}
                    className="flex-1 bg-transparent outline-none text-sm text-charcoal placeholder-gray-500 disabled:opacity-50 py-1"
                  />
                  <button type="submit" disabled={!input.trim() || isLoading}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all
                      ${input.trim() && !isLoading
                        ? 'bg-maroon text-white hover:bg-maroon-700'
                        : 'bg-cream-200 text-gray-600 cursor-not-allowed'
                      }`}>
                    <Send size={13} className={input.trim() ? 'translate-x-0.5' : ''} />
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      )}

      {/* ---- Floating Bubble Button ---- */}
      <button
        onClick={() => { setIsOpen(!isOpen); setUnreadCount(0); }}
        className={`relative w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95
          ${isOpen ? 'bg-charcoal rotate-0' : 'bg-maroon'}`}
        style={{ animation: isOpen ? 'none' : 'botEntrance 0.5s cubic-bezier(0.34,1.56,0.64,1) both' }}
        aria-label="AI Travel Assistant"
      >
        {/* Ping ripple effect — only when closed */}
        {!isOpen && (
          <>
            <span className="absolute inset-0 rounded-full bg-maroon opacity-40 animate-ping" />
            <span className="absolute inset-[-4px] rounded-full border-2 border-gold/30 animate-pulse-slow" />
          </>
        )}

        {/* Icon with rotation transition */}
        <span className={`transition-all duration-300 ${isOpen ? 'rotate-90 scale-90' : 'rotate-0 scale-100'}`}>
          {isOpen ? (
            <X size={22} className="text-white" />
          ) : (
            <Bot size={24} className="text-white" />
          )}
        </span>

        {/* Unread badge with bounce */}
        {unreadCount > 0 && !isOpen && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-charcoal text-xs font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm"
            style={{ animation: 'badgeBounce 0.4s cubic-bezier(0.34,1.56,0.64,1) both' }}>
            {unreadCount}
          </div>
        )}
      </button>

      {/* Inline keyframes */}
      <style>{`
        @keyframes botEntrance {
          0%   { transform: scale(0) rotate(-180deg); opacity: 0; }
          60%  { transform: scale(1.15) rotate(10deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes badgeBounce {
          0%   { transform: scale(0); }
          70%  { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
        @keyframes chatSlideUp {
          0%   { transform: translateY(20px) scale(0.95); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        .chat-window-enter {
          animation: chatSlideUp 0.3s cubic-bezier(0.34,1.56,0.64,1) both;
        }
      `}</style>
    </div>
  );
};

export default FloatingChatBot;
