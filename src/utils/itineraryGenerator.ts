/**
 * Itinerary Generator - Creates mock itineraries from local data
 * Uses existing destinations, culinary, hotels, and mosques data
 */

import { destinations } from '../data/destinations';
import { culinary } from '../data/culinary';
import { hotels } from '../data/hotels';
import { mosques } from '../data/mosques';
import { TravelPlan } from './travelPlanner';

export interface ActivityTime {
  time: string;
  title: string;
  emoji: string;
  type: 'destination' | 'culinary' | 'mosque' | 'hotel' | 'transport' | 'rest' | 'activity';
  description?: string;
  location?: string;
  notes?: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  theme?: string;
  activities: ActivityTime[];
  summary?: string;
}

export interface GeneratedItinerary {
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

class ItineraryGenerator {
  /**
   * Generate itinerary based on travel plan
   */
  static generate(plan: TravelPlan, language: 'id' | 'en' = 'id'): GeneratedItinerary {
    const destinationData = destinations.find(d => 
      d.id === plan.destinationId || 
      d.regionId === plan.destination?.toLowerCase().replace(/\s+/g, '-')
    );

    const region = destinationData?.regionId || plan.destinationId || 'kota-bukittinggi';
    const duration = plan.duration || 3;

    // Get relevant destinations for the region
    const regionDestinations = destinations.filter(d => d.regionId === region);
    const regionCulinary = culinary.filter(c => c.regionId === region);
    const regionHotels = hotels.filter(h => h.regionId === region);
    const regionMosques = mosques.filter(m => m.regionId === region);

    const days: ItineraryDay[] = [];

    for (let d = 1; d <= duration; d++) {
      const dayActivities: ActivityTime[] = [];
      const startTime = parseInt(plan.startTime || '08:00');

      if (d === 1) {
        // Arrival day
        dayActivities.push({
          time: '09:00',
          title: language === 'id' ? 'Perjalanan menuju ' + plan.destination : 'Travel to ' + plan.destination,
          emoji: '🚗',
          type: 'transport',
          description: language === 'id' ? 'Perjalanan dari Padang ke destinasi' : 'Journey from Padang to destination'
        });

        dayActivities.push({
          time: '12:00',
          title: language === 'id' ? 'Istirahat & Makan Siang' : 'Rest & Lunch',
          emoji: '🍽️',
          type: 'culinary',
          description: regionCulinary[0]?.name || 'Local Restaurant'
        });

        dayActivities.push({
          time: '14:00',
          title: regionDestinations[0]?.name || 'Destinasi Utama',
          emoji: '📍',
          type: 'destination',
          location: regionDestinations[0]?.region,
          description: regionDestinations[0]?.description[language] || ''
        });

        if (plan.mosquePreference && regionMosques.length > 0) {
          dayActivities.push({
            time: '16:00',
            title: regionMosques[0]?.name || 'Masjid',
            emoji: '🕌',
            type: 'mosque',
            description: language === 'id' ? 'Salat & istirahat' : 'Prayer & rest'
          });
        }

        dayActivities.push({
          time: '18:00',
          title: language === 'id' ? 'Makan Malam' : 'Dinner',
          emoji: '🍜',
          type: 'culinary',
          description: regionCulinary[1]?.name || 'Local Food'
        });

        dayActivities.push({
          time: '20:00',
          title: language === 'id' ? 'Check-in Hotel' : 'Check-in Hotel',
          emoji: '🏨',
          type: 'hotel',
          location: regionHotels[0]?.name || 'Hotel'
        });
      } else if (d === duration) {
        // Last day - departure
        dayActivities.push({
          time: '08:00',
          title: language === 'id' ? 'Sarapan' : 'Breakfast',
          emoji: '🥐',
          type: 'culinary'
        });

        dayActivities.push({
          time: '10:00',
          title: language === 'id' ? 'Aktivitas Terakhir' : 'Last Activity',
          emoji: '📸',
          type: 'activity',
          description: language === 'id' ? 'Foto-foto kenang-kenangan' : 'Memorial photos'
        });

        dayActivities.push({
          time: '12:00',
          title: language === 'id' ? 'Check-out & Makan Siang' : 'Check-out & Lunch',
          emoji: '🍽️',
          type: 'culinary'
        });

        dayActivities.push({
          time: '14:00',
          title: language === 'id' ? 'Perjalanan Pulang' : 'Return Journey',
          emoji: '🚗',
          type: 'transport',
          description: language === 'id' ? 'Perjalanan kembali ke Padang' : 'Return to Padang'
        });
      } else {
        // Middle days - full exploration
        const destIndex = (d - 2) % regionDestinations.length;
        const dest1 = regionDestinations[destIndex];
        const dest2 = regionDestinations[(destIndex + 1) % regionDestinations.length];
        const culinaryIndex = (d - 2) % regionCulinary.length;

        dayActivities.push({
          time: '07:00',
          title: language === 'id' ? 'Sarapan' : 'Breakfast',
          emoji: '🥐',
          type: 'culinary',
          description: language === 'id' ? 'Sarapan di hotel' : 'Hotel breakfast'
        });

        dayActivities.push({
          time: '09:00',
          title: dest1?.name || 'Destinasi Wisata',
          emoji: '📍',
          type: 'destination',
          location: dest1?.region,
          description: dest1?.description[language]
        });

        dayActivities.push({
          time: '12:00',
          title: language === 'id' ? 'Makan Siang' : 'Lunch',
          emoji: '🍜',
          type: 'culinary',
          description: regionCulinary[culinaryIndex]?.name
        });

        if (plan.mosquePreference && regionMosques.length > 0) {
          dayActivities.push({
            time: '14:00',
            title: regionMosques[(d - 2) % regionMosques.length]?.name || 'Masjid',
            emoji: '🕌',
            type: 'mosque',
            description: language === 'id' ? 'Salat & istirahat' : 'Prayer & rest'
          });
        }

        dayActivities.push({
          time: '16:00',
          title: dest2?.name || 'Destinasi Wisata',
          emoji: '📍',
          type: 'destination',
          location: dest2?.region,
          description: dest2?.description[language]
        });

        dayActivities.push({
          time: '18:00',
          title: language === 'id' ? 'Makan Malam' : 'Dinner',
          emoji: '🍜',
          type: 'culinary',
          description: regionCulinary[(culinaryIndex + 1) % regionCulinary.length]?.name
        });

        dayActivities.push({
          time: '20:00',
          title: language === 'id' ? 'Istirahat' : 'Rest',
          emoji: '😴',
          type: 'rest',
          description: language === 'id' ? 'Istirahat di hotel' : 'Rest at hotel'
        });
      }

      days.push({
        day: d,
        date: new Date(new Date(plan.date || new Date()).getTime() + (d - 1) * 24 * 60 * 60 * 1000).toLocaleDateString('id-ID'),
        activities: dayActivities,
        summary: language === 'id' 
          ? `Hari ${d}: ${dayActivities.length} aktivitas`
          : `Day ${d}: ${dayActivities.length} activities`
      });
    }

    return {
      title: language === 'id' 
        ? `Itinerary ${plan.duration} Hari ke ${plan.destination}`
        : `${plan.duration}-Day Itinerary to ${plan.destination}`,
      destination: plan.destination || '',
      duration: plan.duration || 3,
      travelers: plan.travelers || 1,
      budget: plan.budget || 0,
      travelStyle: plan.travelStyle || 'seimbang',
      days,
      highlights: regionDestinations.slice(0, 3).map(d => d.name),
      notes: language === 'id'
        ? 'Itinerary ini dibuat berdasarkan data prototype RANA WAY dan dapat disesuaikan sesuai preferensi Anda.'
        : 'This itinerary is created based on RANA WAY prototype data and can be customized based on your preferences.'
    };
  }

  /**
   * Modify itinerary by adding/removing activities
   */
  static addCulinaryStop(itinerary: GeneratedItinerary, dayNumber: number, regionId: string, language: 'id' | 'en' = 'id'): GeneratedItinerary {
    if (dayNumber <= 0 || dayNumber > itinerary.days.length) return itinerary;

    const day = itinerary.days[dayNumber - 1];
    const regionCulinary = culinary.filter(c => c.regionId === regionId);

    if (regionCulinary.length === 0) return itinerary;

    const newActivity: ActivityTime = {
      time: '11:00',
      title: regionCulinary[0].name,
      emoji: '🍽️',
      type: 'culinary',
      description: regionCulinary[0].description[language]
    };

    day.activities.push(newActivity);
    day.activities.sort((a, b) => a.time.localeCompare(b.time));

    return itinerary;
  }

  /**
   * Reduce destinations for a more relaxed trip
   */
  static makeRelaxed(itinerary: GeneratedItinerary, language: 'id' | 'en' = 'id'): GeneratedItinerary {
    const modified = JSON.parse(JSON.stringify(itinerary)) as GeneratedItinerary;

    modified.days.forEach(day => {
      // Remove every other destination activity
      const destActivities = day.activities.filter(a => a.type === 'destination');
      if (destActivities.length > 1) {
        day.activities = day.activities.filter(a => 
          a.type !== 'destination' || destActivities.indexOf(a) === 0
        );
      }

      // Add more rest time
      day.activities.push({
        time: '21:00',
        title: language === 'id' ? 'Bersantai' : 'Relax',
        emoji: '😌',
        type: 'rest',
        description: language === 'id' ? 'Waktu santai bebas' : 'Free relaxation time'
      });
    });

    modified.travelStyle = 'santai';
    return modified;
  }
}

export default ItineraryGenerator;
