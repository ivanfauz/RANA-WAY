import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Clock, DollarSign, Users, Calendar, RefreshCw, Edit2, Trash2, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface ActivityTime {
  time: string;
  title: string;
  emoji: string;
  type: 'destination' | 'culinary' | 'mosque' | 'hotel' | 'transport' | 'rest' | 'activity';
  description?: string;
  location?: string;
  notes?: string;
}

interface ItineraryDay {
  day: number;
  date: string;
  theme?: string;
  activities: ActivityTime[];
  summary?: string;
}

interface GeneratedItinerary {
  title: string;
  destination: string;
  duration: number;
  travelers: number;
  budget: number;
  travelStyle: string;
  days: ItineraryDay[];
  totalEstimatedCost?: number;
  highlights?: string[];
  notes?: string;
}

interface ItineraryDisplayProps {
  itinerary: GeneratedItinerary;
  language: string;
  onModify?: (action: string) => void;
  onRegenerate?: () => void;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ 
  itinerary, 
  language, 
  onModify, 
  onRegenerate 
}) => {
  const { t } = useLanguage();
  const [expandedDays, setExpandedDays] = useState<number[]>([0, 1]); // First two days expanded by default
  const [showDetails, setShowDetails] = useState(false);

  const toggleDay = (dayIndex: number) => {
    setExpandedDays(prev =>
      prev.includes(dayIndex)
        ? prev.filter(d => d !== dayIndex)
        : [...prev, dayIndex]
    );
  };

  const getActivityColor = (type: ActivityTime['type']) => {
    const colors: Record<string, string> = {
      destination: 'bg-blue-50 border-blue-200 text-blue-900',
      culinary: 'bg-amber-50 border-amber-200 text-amber-900',
      mosque: 'bg-green-50 border-green-200 text-green-900',
      hotel: 'bg-purple-50 border-purple-200 text-purple-900',
      transport: 'bg-gray-50 border-gray-200 text-gray-900',
      rest: 'bg-pink-50 border-pink-200 text-pink-900',
      activity: 'bg-orange-50 border-orange-200 text-orange-900'
    };
    return colors[type] || 'bg-gray-50 border-gray-200 text-gray-900';
  };

  const formatCurrency = (amount: number) => {
    if (language === 'id') {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }).format(amount);
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="w-full bg-gradient-to-br from-cream-50 to-white rounded-2xl border border-cream-200 p-6 shadow-lg">
      {/* Header with Summary */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-charcoal mb-2">
              ✈️ {itinerary.title}
            </h2>
            <p className="text-sm text-gray-600">
              {language === 'id' ? 'Itinerary yang dipersonalisasi untuk perjalanan Anda' : 'Your personalized itinerary'}
            </p>
          </div>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-sm bg-maroon/10 text-maroon px-4 py-2 rounded-full hover:bg-maroon hover:text-white transition-all font-medium"
          >
            {showDetails ? (language === 'id' ? 'Sembunyikan' : 'Hide') : (language === 'id' ? 'Detail' : 'Details')}
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-white border border-cream-200 rounded-lg p-3 text-center">
            <Calendar size={16} className="text-maroon mx-auto mb-1" />
            <p className="text-xs text-gray-600">{language === 'id' ? 'Durasi' : 'Duration'}</p>
            <p className="text-sm font-bold text-charcoal">{itinerary.duration} {language === 'id' ? 'hari' : 'days'}</p>
          </div>
          <div className="bg-white border border-cream-200 rounded-lg p-3 text-center">
            <Users size={16} className="text-maroon mx-auto mb-1" />
            <p className="text-xs text-gray-600">{language === 'id' ? 'Wisatawan' : 'Travelers'}</p>
            <p className="text-sm font-bold text-charcoal">{itinerary.travelers} {language === 'id' ? 'orang' : 'ppl'}</p>
          </div>
          <div className="bg-white border border-cream-200 rounded-lg p-3 text-center">
            <MapPin size={16} className="text-maroon mx-auto mb-1" />
            <p className="text-xs text-gray-600">{language === 'id' ? 'Destinasi' : 'Destination'}</p>
            <p className="text-sm font-bold text-charcoal truncate">{itinerary.destination}</p>
          </div>
          <div className="bg-white border border-cream-200 rounded-lg p-3 text-center">
            <DollarSign size={16} className="text-maroon mx-auto mb-1" />
            <p className="text-xs text-gray-600">{language === 'id' ? 'Budget' : 'Budget'}</p>
            <p className="text-sm font-bold text-charcoal">{formatCurrency(itinerary.budget)}</p>
          </div>
          <div className="bg-white border border-cream-200 rounded-lg p-3 text-center">
            <RefreshCw size={16} className="text-maroon mx-auto mb-1" />
            <p className="text-xs text-gray-600">{language === 'id' ? 'Gaya' : 'Style'}</p>
            <p className="text-sm font-bold text-charcoal truncate">{itinerary.travelStyle}</p>
          </div>
        </div>
      </div>

      {/* Highlights */}
      {itinerary.highlights && itinerary.highlights.length > 0 && (
        <div className="mb-6 p-4 bg-gold/10 border border-gold/20 rounded-xl">
          <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">
            {language === 'id' ? '🌟 Highlight' : '🌟 Highlights'}
          </p>
          <div className="flex flex-wrap gap-2">
            {itinerary.highlights.map((highlight, idx) => (
              <span key={idx} className="inline-block bg-white text-charcoal text-xs px-3 py-1 rounded-full border border-gold/20">
                {highlight}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Days Timeline */}
      <div className="mb-6 space-y-3">
        <p className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-4">
          {language === 'id' ? '📅 Hari Demi Hari' : '📅 Day by Day'}
        </p>

        {itinerary.days.map((day, dayIndex) => {
          const isExpanded = expandedDays.includes(dayIndex);

          return (
            <div key={dayIndex} className="border border-cream-200 rounded-xl overflow-hidden bg-white hover:border-maroon/30 transition-all">
              {/* Day Header - Always Visible */}
              <button
                onClick={() => toggleDay(dayIndex)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-cream-50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="bg-maroon/10 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-maroon">{day.day}</span>
                  </div>
                  <div className="text-left min-w-0">
                    <p className="font-semibold text-charcoal">
                      {language === 'id' ? `Hari ${day.day}` : `Day ${day.day}`}
                    </p>
                    <p className="text-xs text-gray-500">{day.date} {day.theme && `• ${day.theme}`}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="bg-maroon/10 text-maroon text-xs font-semibold px-2 py-1 rounded-full">
                    {day.activities.length} {language === 'id' ? 'aktivitas' : 'activities'}
                  </span>
                  {isExpanded ? (
                    <ChevronUp size={18} className="text-maroon" />
                  ) : (
                    <ChevronDown size={18} className="text-gray-400" />
                  )}
                </div>
              </button>

              {/* Day Activities - Show When Expanded */}
              {isExpanded && (
                <div className="bg-cream-50 border-t border-cream-200 p-4 space-y-3">
                  {day.activities.map((activity, actIdx) => (
                    <div key={actIdx} className={`border rounded-lg p-3 ${getActivityColor(activity.type)}`}>
                      <div className="flex items-start gap-3">
                        <div className="text-2xl flex-shrink-0 mt-1">{activity.emoji}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock size={14} className="flex-shrink-0" />
                            <p className="font-bold text-sm">{activity.time}</p>
                          </div>
                          <p className="font-semibold text-sm">{activity.title}</p>
                          {activity.location && (
                            <p className="text-xs mt-1 flex items-center gap-1">
                              <MapPin size={12} className="flex-shrink-0" />
                              {activity.location}
                            </p>
                          )}
                          {activity.description && (
                            <p className="text-xs mt-1 italic opacity-75">{activity.description}</p>
                          )}
                          {activity.notes && (
                            <p className="text-xs mt-1 font-semibold opacity-80">💡 {activity.notes}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Day Summary */}
                  {day.summary && (
                    <div className="bg-white border border-cream-300 rounded-lg p-3 mt-2">
                      <p className="text-xs font-semibold text-gray-600 uppercase mb-1">
                        {language === 'id' ? 'Ringkasan Hari' : 'Day Summary'}
                      </p>
                      <p className="text-sm text-charcoal">{day.summary}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detailed Information */}
      {showDetails && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-3">
          <p className="text-sm font-semibold text-blue-900 uppercase tracking-wider">
            {language === 'id' ? 'ℹ️ Informasi Lengkap' : 'ℹ️ Full Details'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="font-semibold text-blue-900">{language === 'id' ? 'Gaya Perjalanan' : 'Travel Style'}</p>
              <p className="text-blue-800">{itinerary.travelStyle}</p>
            </div>
            {itinerary.totalEstimatedCost && (
              <div>
                <p className="font-semibold text-blue-900">{language === 'id' ? 'Estimasi Total' : 'Total Estimate'}</p>
                <p className="text-blue-800">{formatCurrency(itinerary.totalEstimatedCost)}</p>
              </div>
            )}
          </div>
          {itinerary.notes && (
            <div className="mt-3">
              <p className="font-semibold text-blue-900 mb-1">{language === 'id' ? 'Catatan' : 'Notes'}</p>
              <p className="text-blue-800 text-sm">{itinerary.notes}</p>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-cream-200">
        <button
          onClick={() => onModify?.('relax')}
          className="flex items-center gap-2 bg-maroon/10 text-maroon hover:bg-maroon hover:text-white px-4 py-2 rounded-full text-xs font-semibold transition-all"
          title={language === 'id' ? 'Kurangi aktivitas, lebih santai' : 'Reduce activities, more relaxed'}
        >
          <Edit2 size={14} />
          {language === 'id' ? 'Lebih Santai' : 'More Relaxed'}
        </button>

        <button
          onClick={() => onModify?.('add-culinary')}
          className="flex items-center gap-2 bg-amber-50 text-amber-900 hover:bg-amber-500 hover:text-white border border-amber-200 hover:border-amber-500 px-4 py-2 rounded-full text-xs font-semibold transition-all"
          title={language === 'id' ? 'Tambahkan destinasi kuliner' : 'Add culinary spots'}
        >
          <Plus size={14} />
          {language === 'id' ? 'Tambah Kuliner' : 'Add Food'}
        </button>

        <button
          onClick={() => onModify?.('add-culture')}
          className="flex items-center gap-2 bg-blue-50 text-blue-900 hover:bg-blue-500 hover:text-white border border-blue-200 hover:border-blue-500 px-4 py-2 rounded-full text-xs font-semibold transition-all"
          title={language === 'id' ? 'Tambahkan tempat budaya' : 'Add cultural sites'}
        >
          <Plus size={14} />
          {language === 'id' ? 'Tambah Budaya' : 'Add Culture'}
        </button>

        <button
          onClick={() => onModify?.('add-mosque')}
          className="flex items-center gap-2 bg-green-50 text-green-900 hover:bg-green-500 hover:text-white border border-green-200 hover:border-green-500 px-4 py-2 rounded-full text-xs font-semibold transition-all"
          title={language === 'id' ? 'Tambahkan masjid' : 'Add mosques'}
        >
          <Plus size={14} />
          {language === 'id' ? 'Tambah Masjid' : 'Add Mosques'}
        </button>

        <button
          onClick={onRegenerate}
          className="flex items-center gap-2 ml-auto bg-gold/20 text-gold hover:bg-gold hover:text-white px-4 py-2 rounded-full text-xs font-semibold transition-all"
          title={language === 'id' ? 'Regenerasi dengan preferensi berbeda' : 'Regenerate with different preferences'}
        >
          <RefreshCw size={14} />
          {language === 'id' ? 'Regenerasi' : 'Regenerate'}
        </button>
      </div>
    </div>
  );
};

export default ItineraryDisplay;
