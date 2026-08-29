import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ArrowRight, MapPin, Star, X, Minimize2, Maximize2, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { processMessage } from '../utils/aiEngine';
import { formatRating } from '../utils/helpers';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendations?: any[];
  type?: string;
  relatedLinks?: { label: string; path: string }[];
  timestamp: Date;
}

// ---- Typing indicator dots ----
const TypingDots = () => (
  <div className="flex items-center gap-1 px-1 py-0.5">
    {[0, 150, 300].map((delay) => (
      <div key={delay}
        className="w-2 h-2 bg-maroon/60 rounded-full animate-bounce"
        style={{ animationDelay: `${delay}ms`, animationDuration: '1s' }} />
    ))}
  </div>
);

// ---- Recommendation card ----
const RecommendationCard = ({ item, getPath, getIcon }: { item: any; getPath: (i: any) => string; getIcon: (i: any) => string }) => (
  <Link to={getPath(item)}
    className="flex items-center gap-2.5 bg-cream rounded-xl p-2.5 border border-cream-200 hover:border-maroon/30 hover:bg-maroon/5 transition-all group min-w-0">
    <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 bg-cream-200 flex items-center justify-center text-base">
      {item.image
        ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        : <span>{getIcon(item)}</span>
      }
    </div>
    <div className="min-w-0 flex-1">
      <div className="text-xs font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{item.name}</div>
      {item.region && (
        <div className="text-xs text-gray-400 flex items-center gap-0.5 mt-0.5 line-clamp-1">
          <MapPin size={9} />{item.region}
        </div>
      )}
      {item.rating && (
        <div className="flex items-center gap-0.5 mt-0.5">
          <Star size={9} className="text-gold fill-current" />
          <span className="text-xs text-gray-500">{formatRating(item.rating)}</span>
        </div>
      )}
    </div>
    <ArrowRight size={12} className="text-maroon/40 group-hover:text-maroon flex-shrink-0 transition-colors" />
  </Link>
);

const AITravelAssistant = () => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([{
    id: '0',
    role: 'assistant',
    text: t('ai', 'welcomeMessage'),
    timestamp: new Date()
  }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestedPrompts = [
    t('ai', 'prompt1'),
    t('ai', 'prompt2'),
    t('ai', 'prompt3'),
    t('ai', 'prompt4'),
    t('ai', 'prompt5'),
    t('ai', 'prompt6'),
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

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
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const getRecommendationPath = (item: any) => {
    if (item.rooms) return `/hotels/${item.id}`;
    if (item.category === 'culinary' || item.type === 'restaurant' || item.type === 'food-stall') return `/culinary`;
    if (item.itinerary) return `/trips/${item.id}`;
    if (item.regionId !== undefined && !item.rooms && !item.itinerary && !item.capacity) return `/destinations/${item.id}`;
    if (item.capacity) return `/mosques`;
    return `/explore`;
  };

  const getRecommendationIcon = (item: any) => {
    if (item.rooms) return '🏨';
    if (item.itinerary) return '✈️';
    if (item.capacity) return '🕌';
    if (item.category === 'nature') return '🌿';
    if (item.category === 'culture') return '🏛️';
    if (item.category === 'adventure') return '🧗';
    if (item.type === 'restaurant' || item.type === 'food-stall' || item.type === 'snack' || item.type === 'beverage') return '🍛';
    return '📍';
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-cream-50 via-white to-cream-100 flex flex-col">
      {/* ---- Chat Header ---- */}
      <div className="flex-shrink-0 bg-charcoal shadow-lg">
        {/* Marawa stripe */}
        <div className="flex h-1">
          <div className="flex-1 bg-maroon" />
          <div className="flex-1 bg-gold" />
          <div className="flex-1 bg-charcoal-light" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          {/* Bot avatar with pulse */}
          <div className="relative flex-shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-maroon to-maroon-700 rounded-2xl flex items-center justify-center shadow-lg">
              <Bot size={22} className="text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-charcoal" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-white text-base">{t('ai', 'title')}</h1>
              <span className="text-xs bg-gold/20 text-gold border border-gold/30 px-2 py-0.5 rounded-full font-medium">
                RANA WAY
              </span>
            </div>
            <p className="text-cream-400 text-xs mt-0.5">
              {isLoading
                ? (language === 'id' ? 'Sedang mengetik...' : 'Typing...')
                : (language === 'id' ? '● Online — Siap membantu' : '● Online — Ready to help')}
            </p>
          </div>
        </div>
      </div>

      {/* ---- Chat Body ---- */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">

          {messages.map((message, idx) => {
            const isUser = message.role === 'user';
            const isFirst = idx === 0;
            const prevSameRole = idx > 0 && messages[idx - 1].role === message.role;

            return (
              <div key={message.id}
                className={`flex items-end gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-fade-in`}>

                {/* Avatar */}
                <div className={`flex-shrink-0 ${prevSameRole ? 'invisible' : ''}`}>
                  {isUser ? (
                    <div className="w-8 h-8 bg-gradient-to-br from-cream-300 to-cream-400 rounded-full flex items-center justify-center shadow-sm">
                      <User size={15} className="text-charcoal" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-gradient-to-br from-maroon to-maroon-700 rounded-full flex items-center justify-center shadow-sm">
                      <Bot size={15} className="text-white" />
                    </div>
                  )}
                </div>

                {/* Bubble + content */}
                <div className={`flex flex-col gap-2 max-w-[80%] sm:max-w-[72%] ${isUser ? 'items-end' : 'items-start'}`}>
                  {/* Main bubble */}
                  <div className={`relative px-4 py-3 shadow-sm
                    ${isUser
                      ? 'bg-maroon text-white rounded-2xl rounded-br-md'
                      : 'bg-white text-charcoal rounded-2xl rounded-bl-md border border-cream-200'
                    }`}>
                    {/* Tail */}
                    {isUser ? (
                      <div className="absolute bottom-0 right-[-6px] w-3 h-3 bg-maroon"
                        style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }} />
                    ) : (
                      <div className="absolute bottom-0 left-[-6px] w-3 h-3 bg-white border-l border-b border-cream-200"
                        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />
                    )}
                    <p className={`text-sm leading-relaxed whitespace-pre-line ${isUser ? 'text-white' : 'text-charcoal'}`}>
                      {message.text}
                    </p>
                  </div>

                  {/* Recommendation cards */}
                  {!isUser && message.recommendations && message.recommendations.length > 0 && (
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {message.recommendations.slice(0, 6).map((item: any) => (
                        <RecommendationCard
                          key={item.id}
                          item={item}
                          getPath={getRecommendationPath}
                          getIcon={getRecommendationIcon}
                        />
                      ))}
                    </div>
                  )}

                  {/* Quick link pills */}
                  {!isUser && message.relatedLinks && message.relatedLinks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {message.relatedLinks.map((link) => (
                        <Link key={link.path} to={link.path}
                          className="flex items-center gap-1 text-xs bg-maroon/10 text-maroon px-3 py-1.5 rounded-full hover:bg-maroon hover:text-white transition-all font-medium border border-maroon/20">
                          {link.label} <ArrowRight size={10} />
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Timestamp */}
                  <div className={`text-xs text-gray-400 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing bubble */}
          {isLoading && (
            <div className="flex items-end gap-2.5 flex-row animate-fade-in">
              <div className="w-8 h-8 bg-gradient-to-br from-maroon to-maroon-700 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                <Bot size={15} className="text-white" />
              </div>
              <div className="bg-white border border-cream-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm relative">
                <div className="absolute bottom-0 left-[-6px] w-3 h-3 bg-white border-l border-b border-cream-200"
                  style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />
                <TypingDots />
              </div>
            </div>
          )}

          {/* Suggested prompts — shown only on welcome state */}
          {messages.length === 1 && !isLoading && (
            <div className="mt-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 text-center">
                {t('ai', 'suggestedPrompts')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {suggestedPrompts.map((prompt) => (
                  <button key={prompt} onClick={() => sendMessage(prompt)}
                    className="flex items-center gap-2 text-left bg-white border border-cream-200 text-charcoal text-sm px-4 py-3 rounded-2xl hover:border-maroon/40 hover:bg-maroon/5 hover:text-maroon transition-all shadow-sm group">
                    <span className="text-base flex-shrink-0">💬</span>
                    <span className="line-clamp-1 text-xs">{prompt}</span>
                    <ArrowRight size={13} className="ml-auto text-maroon/30 group-hover:text-maroon flex-shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ---- Input Bar ---- */}
      <div className="flex-shrink-0 bg-white/80 backdrop-blur-md border-t border-cream-200 shadow-lg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3">
          <form onSubmit={handleSubmit}
            className="flex items-center gap-2 bg-cream rounded-2xl border border-cream-300 focus-within:border-maroon focus-within:ring-2 focus-within:ring-maroon/20 transition-all px-4 py-2">
            {/* Bot icon in input */}
            <div className="w-7 h-7 bg-maroon/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Bot size={14} className="text-maroon" />
            </div>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t('ai', 'typeMessage')}
              disabled={isLoading}
              className="flex-1 bg-transparent outline-none text-sm text-charcoal placeholder-gray-400 disabled:opacity-50 py-1.5"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all
                ${input.trim() && !isLoading
                  ? 'bg-maroon text-white shadow-md hover:bg-maroon-700 hover:scale-105'
                  : 'bg-cream-200 text-gray-400 cursor-not-allowed'
                }`}
            >
              <Send size={15} className={input.trim() ? 'translate-x-0.5' : ''} />
            </button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-2">
            {language === 'id'
              ? 'AI ini memberikan rekomendasi berdasarkan data RANA WAY'
              : 'This AI provides recommendations based on RANA WAY data'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AITravelAssistant;
