import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ArrowRight, MapPin, Star, X, Minimize2, Maximize2, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { processMessage } from '../utils/aiEngine';
import { formatRating } from '../utils/helpers';
import { TravelPlan, TravelPlannerManager } from '../utils/travelPlanner';
import ItineraryGenerator from '../utils/itineraryGenerator';
import ItineraryDisplay from '../components/ai/ItineraryDisplay';
import { PersistenceService } from '../utils/persistenceService';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendations?: any[];
  type?: string;
  relatedLinks?: { label: string; path: string }[];
  timestamp: Date;
  isPlanner?: boolean;
  plannerStep?: number;
}

interface QuickAction {
  id: string;
  icon: string;
  label: string;
  intent: string;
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

// ---- Quick Actions Buttons ----
const QuickActionsBar = ({ onAction, language }: { onAction: (text: string) => void; language: string }) => {
  const actions: QuickAction[] = [
    { id: 'start-planner', icon: '✨', label: language === 'id' ? 'Mulai Planner' : 'Start Planner', intent: 'planner' },
    { id: 'search-dest', icon: '📝', label: language === 'id' ? 'Cari Destinasi' : 'Find Destination', intent: 'destination' },
    { id: 'search-food', icon: '🝜', label: language === 'id' ? 'Cari Kuliner' : 'Find Food', intent: 'culinary' },
    { id: 'search-hotel', icon: '🝨', label: language === 'id' ? 'Cari Hotel' : 'Find Hotel', intent: 'hotel' },
    { id: 'search-mosque', icon: '🕌', label: language === 'id' ? 'Cari Masjid' : 'Find Mosque', intent: 'mosque' },
    { id: 'search-culture', icon: '🝛︝', label: language === 'id' ? 'Jelajahi Budaya' : 'Explore Culture', intent: 'culture' },
    { id: 'itinerary', icon: '🗺︝', label: language === 'id' ? 'Buat Itinerary' : 'Create Itinerary', intent: 'itinerary' },
    { id: 'budget', icon: '💰', label: language === 'id' ? 'Hitung Budget' : 'Calculate Budget', intent: 'budget' },
    { id: 'weather', icon: '🌤︝', label: language === 'id' ? 'Info Cuaca' : 'Weather Info', intent: 'weather' },
  ];

  const prompts: Record<string, string> = {
    planner: language === 'id' ? 'Saya ingin merencanakan perjalanan ke Sumatra Barat.' : 'I want to plan a trip to West Sumatra.',
    destination: language === 'id' ? 'Apa saja destinasi wisata di Sumatra Barat?' : 'What are the tourist destinations in West Sumatra?',
    culinary: language === 'id' ? 'Rekomendasi kuliner Sumatra Barat?' : 'Recommend Sumatra Barat culinary?',
    hotel: language === 'id' ? 'Hotel di mana yang bagus?' : 'What are good hotels?',
    mosque: language === 'id' ? 'Masjid-masjid di Sumatra Barat?' : 'Mosques in West Sumatra?',
    culture: language === 'id' ? 'Ceritakan tentang budaya Minangkabau.' : 'Tell me about Minangkabau culture.',
    itinerary: language === 'id' ? 'Buat itinerary 3 hari untuk saya.' : 'Create a 3-day itinerary for me.',
    budget: language === 'id' ? 'Berapa budget untuk perjalanan 3 hari?' : 'How much budget for a 3-day trip?',
    weather: language === 'id' ? 'Cuaca di Sumatra Barat sekarang?' : 'What is the weather in West Sumatra?',
  };

  return (
    <div className="w-full overflow-x-auto pb-2 mb-4 scrollbar-hide">
      <div className="flex gap-2 px-4 sm:px-6 min-w-max">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onAction(prompts[action.intent])}
            className="flex items-center gap-1.5 bg-white border border-cream-300 text-charcoal hover:border-maroon hover:bg-maroon hover:text-white transition-all px-3 py-2 rounded-full text-xs font-medium shadow-sm flex-shrink-0 whitespace-nowrap"
            title={action.label}
          >
            <span className="text-base">{action.icon}</span>
            <span className="hidden sm:inline">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ---- Recommendation card ----
const RecommendationCard = ({ item, getPath, getIcon }: { item: any; getPath: (i: any) => string; getIcon: (i: any) => string }) => (
  <Link to={getPath(item)}
    className="flex items-center gap-2.5 bg-cream rounded-xl p-2.5 border border-cream-200 hover:border-maroon/30 hover:bg-maroon/5 transition-all group min-w-0">
    <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 bg-cream-200 flex items-center justify-center text-base">
      {item.image
        ? <img src={item.image} alt={item.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        : <span>{getIcon(item)}</span>
      }
    </div>
    <div className="min-w-0 flex-1">
      <div className="text-xs font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{item.name}</div>
      {item.region && (
        <div className="text-xs text-gray-600 flex items-center gap-0.5 mt-0.5 line-clamp-1">
          <MapPin size={9} />{item.region}
        </div>
      )}
      {item.rating && (
        <div className="flex items-center gap-0.5 mt-0.5">
          <Star size={9} className="text-gold fill-current" />
          <span className="text-xs text-gray-700">{formatRating(item.rating)}</span>
        </div>
      )}
    </div>
    <ArrowRight size={12} className="text-maroon/40 group-hover:text-maroon flex-shrink-0 transition-colors" />
  </Link>
);

const AITravelAssistant = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'AI Asisten',
    description: language === 'id' ? 'Tanya apa saja tentang wisata Sumatera Barat � destinasi, kuliner halal, hotel, itinerary � ke AI asisten RANA WAY.' : 'Ask anything about West Sumatra travel � destinations, halal food, hotels, itineraries � with the RANA WAY AI assistant.',
  });

  
  // ---- Chat State ----
  const [messages, setMessages] = useState<Message[]>([{
    id: '0',
    role: 'assistant',
    text: t('ai', 'welcomeMessage'),
    timestamp: new Date(),
    isPlanner: false
  }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // ---- Travel Planner State ----
  const [plannerMode, setPlannerMode] = useState(false);
  const [travelPlan, setTravelPlan] = useState<TravelPlan>({});
  const [generatedItinerary, setGeneratedItinerary] = useState<any>(null);
  const [plannerStep, setPlannerStep] = useState(0);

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

  // ---- Load persisted data on mount ----
  useEffect(() => {
    if (PersistenceService.isAvailable()) {
      const savedChat = PersistenceService.loadChatHistory();
      const savedPlan = PersistenceService.loadTravelPlan();
      const savedItinerary = PersistenceService.loadItinerary();
      const savedStep = PersistenceService.loadPlannerStep();

      if (savedChat.length > 0) {
        setMessages(savedChat.map(msg => ({
          ...msg,
          timestamp: new Date(msg.timestamp as any)
        })) as any);
      }
      if (savedPlan) setTravelPlan(savedPlan);
      if (savedItinerary) setGeneratedItinerary(savedItinerary);
      if (savedStep > 0) setPlannerStep(savedStep);
    }
  }, []); // Only on mount

  // ---- Auto-save chat history ----
  useEffect(() => {
    if (messages.length > 1) { // Don't save welcome message alone
      const toSave = messages.map(msg => ({
        ...msg,
        timestamp: msg.timestamp.toISOString()
      })) as any;
      PersistenceService.saveChatHistory(toSave);
    }
  }, [messages]);

  // ---- Auto-save travel plan ----
  useEffect(() => {
    if (Object.keys(travelPlan).length > 0) {
      PersistenceService.saveTravelPlan(travelPlan);
    }
  }, [travelPlan]);

  // ---- Auto-save itinerary ----
  useEffect(() => {
    if (generatedItinerary) {
      PersistenceService.saveItinerary(generatedItinerary);
    }
  }, [generatedItinerary]);

  // ---- Auto-save planner step ----
  useEffect(() => {
    if (plannerStep > 0) {
      PersistenceService.savePlannerStep(plannerStep);
    }
  }, [plannerStep]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text.trim(),
      timestamp: new Date(),
      isPlanner: plannerMode
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 700 + Math.random() * 500));

    // ---- Handle Travel Planner Mode ----
    if (plannerMode) {
      const currentStep = TravelPlannerManager.getNextStep(travelPlan);
      
      if (!currentStep) {
        // All steps completed - generate itinerary
        const itinerary = ItineraryGenerator.generate(travelPlan, language as 'id' | 'en');
        setGeneratedItinerary(itinerary);
        
        const confirmationText = TravelPlannerManager.getConfirmationMessage(travelPlan, language as 'id' | 'en');
        
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: confirmationText + (language === 'id' 
            ? '\n\n✈︝ Itinerary Anda telah dihasilkan!' 
            : '\n\n✈︝ Your itinerary has been generated!'),
          recommendations: itinerary.highlights ? itinerary.highlights.map(h => ({ name: h, id: h })) : [],
          type: 'itinerary',
          timestamp: new Date(),
          isPlanner: true,
          plannerStep
        };
        
        setMessages(prev => [...prev, assistantMessage]);
        setPlannerMode(false);
        setIsLoading(false);
        setTimeout(() => inputRef.current?.focus(), 100);
        return;
      }

      // Update travel plan based on current step
      const fieldKey = currentStep.fieldKey as keyof TravelPlan;
      const updatedPlan = { ...travelPlan, [fieldKey]: text.trim() };
      setTravelPlan(updatedPlan);
      setPlannerStep(plannerStep + 1);

      // Get next step or show confirmation
      const nextStep = TravelPlannerManager.getNextStep(updatedPlan);
      let responseText = '';

      if (nextStep) {
        responseText = (language === 'id' ? '✅ Terjawab. ' : '✅ Noted. ') + nextStep.question;
      } else {
        const itinerary = ItineraryGenerator.generate(updatedPlan, language as 'id' | 'en');
        setGeneratedItinerary(itinerary);
        responseText = TravelPlannerManager.getConfirmationMessage(updatedPlan, language as 'id' | 'en');
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: responseText,
        timestamp: new Date(),
        isPlanner: true,
        plannerStep: plannerStep + 1
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }

    // ---- Handle Regular Chat Mode ----
    const response = processMessage(text, language as 'id' | 'en');

    // Detect if user wants to start planner
    if (text.toLowerCase().includes('rencanakan') || 
        text.toLowerCase().includes('planner') ||
        text.toLowerCase().includes('itinerary') ||
        text.toLowerCase().includes('liburan')) {
      setPlannerMode(true);
      setPlannerStep(0);
      setTravelPlan({});
      setGeneratedItinerary(null);
    }

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      text: response.text,
      recommendations: response.recommendations,
      type: response.type,
      relatedLinks: response.relatedLinks,
      timestamp: new Date(),
      isPlanner: false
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
    if (item.rooms) return '🝨';
    if (item.itinerary) return '✈︝';
    if (item.capacity) return '🕌';
    if (item.category === 'nature') return '🌿';
    if (item.category === 'culture') return '🝛︝';
    if (item.category === 'adventure') return '🧗';
    if (item.type === 'restaurant' || item.type === 'food-stall' || item.type === 'snack' || item.type === 'beverage') return '🝛';
    return '📝';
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
                : (language === 'id' ? '◝ Online — Siap membantu' : '◝ Online — Ready to help')}
            </p>
          </div>
          <button
            onClick={() => {
              if (window.confirm(language === 'id' ? 'Hapus semua chat dan rencana perjalanan?' : 'Clear all chat and travel plans?')) {
                PersistenceService.clearAll();
                setMessages([{
                  id: '0',
                  role: 'assistant',
                  text: t('ai', 'welcomeMessage'),
                  timestamp: new Date(),
                  isPlanner: false
                }]);
                setTravelPlan({});
                setGeneratedItinerary(null);
                setPlannerMode(false);
                setPlannerStep(0);
              }
            }}
            className="flex-shrink-0 text-xs bg-maroon/20 hover:bg-red-500 text-cream hover:text-white px-2 py-1.5 rounded-lg transition-all"
            title={language === 'id' ? 'Hapus semua data' : 'Clear all data'}
          >
            {language === 'id' ? '🗑︝ Hapus' : '🗑︝ Clear'}
          </button>
        </div>
      </div>

      {/* ---- Chat Body ---- */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          
          {/* Quick Actions - Only show if no planner mode and messages is 1 */}
          {!plannerMode && messages.length === 1 && !isLoading && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3 text-center">
                {language === 'id' ? 'Aksi Cepat' : 'Quick Actions'}
              </p>
              <QuickActionsBar onAction={sendMessage} language={language} />
            </div>
          )}

          {/* Planner Mode Indicator */}
          {plannerMode && (
            <div className="mb-6 p-4 bg-maroon/10 border border-maroon/20 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-maroon" />
                <span className="text-sm font-semibold text-maroon">
                  {language === 'id' ? '🗺︝ Mode Planner Aktif' : '🗺︝ Planner Mode Active'}
                </span>
              </div>
              <button
                onClick={() => {
                  setPlannerMode(false);
                  setTravelPlan({});
                  setPlannerStep(0);
                  setGeneratedItinerary(null);
                }}
                className="text-xs bg-maroon/20 hover:bg-maroon text-maroon hover:text-white px-3 py-1 rounded-full transition-all"
              >
                {language === 'id' ? 'Batalkan' : 'Cancel'}
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-4">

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
                  <div className={`text-xs text-gray-600 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Itinerary Display - Show when generated */}
          {generatedItinerary && (
            <div className="mt-6 mb-6 animate-fade-in">
              <ItineraryDisplay 
                itinerary={generatedItinerary}
                language={language}
                onModify={(action) => {
                  sendMessage(action === 'relax' 
                    ? (language === 'id' ? 'Saya ingin lebih santai, kurangi aktivitas' : 'I want a more relaxed pace, reduce activities')
                    : action === 'add-culinary'
                    ? (language === 'id' ? 'Tambahkan destinasi kuliner' : 'Add culinary spots')
                    : action === 'add-culture'
                    ? (language === 'id' ? 'Tambahkan tempat budaya' : 'Add cultural sites')
                    : (language === 'id' ? 'Tambahkan masjid' : 'Add mosques')
                  );
                }}
                onRegenerate={() => {
                  sendMessage(language === 'id' ? 'Buat itinerary lagi dengan preferensi berbeda' : 'Generate a different itinerary');
                }}
              />
            </div>
          )}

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
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3 text-center">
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
              aria-label={t('ai', 'typeMessage')}
              disabled={isLoading}
              className="flex-1 bg-transparent outline-none text-sm text-charcoal placeholder-gray-500 disabled:opacity-50 py-1.5 min-h-11"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all
                ${input.trim() && !isLoading
                  ? 'bg-maroon text-white shadow-md hover:bg-maroon-700 hover:scale-105'
                  : 'bg-cream-200 text-gray-600 cursor-not-allowed'
                }`}
            >
              <Send size={15} className={input.trim() ? 'translate-x-0.5' : ''} />
            </button>
          </form>
          <p className="text-center text-xs text-gray-600 mt-2">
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
