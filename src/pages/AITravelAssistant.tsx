import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ArrowRight, MapPin, Star } from 'lucide-react';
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

    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 600));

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
    if (item.regionId !== undefined && !item.rooms && !item.itinerary) return `/destinations/${item.id}`;
    if (item.regionId !== undefined && item.capacity) return `/mosques`;
    return `/explore`;
  };

  const getRecommendationIcon = (item: any) => {
    if (item.rooms) return '🏨';
    if (item.itinerary) return '✈️';
    if (item.capacity) return '🕌';
    if (item.category === 'nature') return '🌿';
    if (item.category === 'culture') return '🏛️';
    if (item.type === 'restaurant' || item.type === 'food-stall') return '🍛';
    return '📍';
  };

  return (
    <div className="pt-16 h-screen flex flex-col bg-cream-50">
      {/* Header */}
      <div className="bg-charcoal text-white px-4 sm:px-6 lg:px-8 py-5 flex-shrink-0">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 bg-maroon rounded-xl flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg">{t('ai', 'title')}</h1>
            <p className="text-cream-300 text-xs">{t('ai', 'subtitle')}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.role === 'assistant' && (
                <div className="w-8 h-8 bg-maroon rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot size={16} className="text-white" />
                </div>
              )}

              <div className={`max-w-2xl ${message.role === 'user' ? 'order-first' : ''}`}>
                <div className={`rounded-2xl px-5 py-4 ${message.role === 'user' ? 'bg-maroon text-white ml-auto' : 'bg-white border border-cream-200 shadow-sm'}`}>
                  <p className={`text-sm leading-relaxed whitespace-pre-line ${message.role === 'user' ? 'text-white' : 'text-charcoal'}`}>
                    {message.text}
                  </p>
                </div>

                {/* Recommendations */}
                {message.recommendations && message.recommendations.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {message.recommendations.slice(0, 6).map((item: any) => (
                      <Link key={item.id} to={getRecommendationPath(item)}
                        className="bg-white border border-cream-200 rounded-xl p-3 hover:border-maroon/40 hover:shadow-sm transition-all group">
                        <div className="flex items-start gap-2">
                          <span className="text-xl flex-shrink-0">{getRecommendationIcon(item)}</span>
                          <div className="min-w-0">
                            <div className="font-medium text-charcoal text-xs group-hover:text-maroon transition-colors line-clamp-2">{item.name}</div>
                            {item.region && <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-0.5 line-clamp-1"><MapPin size={9} />{item.region}</div>}
                            {item.rating && (
                              <div className="flex items-center gap-0.5 mt-1">
                                <Star size={10} className="text-gold fill-current" />
                                <span className="text-xs font-medium">{formatRating(item.rating)}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Related links */}
                {message.relatedLinks && message.relatedLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {message.relatedLinks.map((link) => (
                      <Link key={link.path} to={link.path}
                        className="flex items-center gap-1.5 text-xs bg-maroon/10 text-maroon px-3 py-1.5 rounded-full hover:bg-maroon hover:text-white transition-all font-medium">
                        {link.label} <ArrowRight size={11} />
                      </Link>
                    ))}
                  </div>
                )}

                <div className={`text-xs text-gray-400 mt-1.5 ${message.role === 'user' ? 'text-right' : ''}`}>
                  {message.timestamp.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 bg-cream-200 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <User size={16} className="text-charcoal" />
                </div>
              )}
            </div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 bg-maroon rounded-lg flex items-center justify-center flex-shrink-0">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white border border-cream-200 rounded-2xl px-5 py-4 shadow-sm">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-maroon rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-maroon rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-maroon rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span>{t('ai', 'thinking')}</span>
                </div>
              </div>
            </div>
          )}

          {/* Suggested prompts (show when only welcome message) */}
          {messages.length === 1 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 pl-11">
                {t('ai', 'suggestedPrompts')}
              </p>
              <div className="grid sm:grid-cols-2 gap-2 pl-11">
                {suggestedPrompts.map((prompt) => (
                  <button key={prompt} onClick={() => sendMessage(prompt)}
                    className="text-left bg-white border border-cream-200 text-charcoal text-sm px-4 py-3 rounded-xl hover:border-maroon/40 hover:bg-maroon/5 transition-all">
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="flex-shrink-0 bg-white border-t border-cream-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input ref={inputRef} type="text" value={input} onChange={e => setInput(e.target.value)}
              placeholder={t('ai', 'typeMessage')}
              disabled={isLoading}
              className="flex-1 input-field py-3 disabled:opacity-50" />
            <button type="submit" disabled={!input.trim() || isLoading}
              className="btn-primary px-5 py-3 disabled:opacity-50 disabled:cursor-not-allowed">
              <Send size={16} />
              <span className="hidden sm:inline">{t('ai', 'send')}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AITravelAssistant;
