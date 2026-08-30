/**
 * Travel Planner - Structured travel planning state and logic
 * No backend - all data is stored in frontend state
 */

export interface TravelPlan {
  destination?: string;
  destinationId?: string;
  date?: string; // ISO format
  duration?: number; // days
  startTime?: string; // HH:00
  travelers?: number;
  budget?: number; // in IDR
  transportation?: 'pribadi' | 'motor' | 'rental' | 'umum' | string;
  interests?: string[]; // 'alam', 'pantai', 'budaya', 'kuliner', 'fotografi', 'keluarga', 'religi'
  halalPreference?: boolean;
  mosquePreference?: boolean;
  travelStyle?: 'santai' | 'seimbang' | 'padat';
  requiredDestinations?: string[]; // destination IDs
  notes?: string;
}

export interface PlannerStep {
  step: number;
  question: string;
  field: keyof TravelPlan;
  type: 'text' | 'number' | 'date' | 'choice' | 'multiselect' | 'yesno';
  choices?: { id: string; label: string; emoji?: string }[];
  next?: 'confirm' | 'step';
  description?: string;
}

export const PLANNER_STEPS: PlannerStep[] = [
  {
    step: 1,
    question: 'Perjalanan kali ini ingin ke daerah mana? (atau ketik nama tempat)',
    field: 'destination',
    type: 'text',
    description: 'Nama kota atau kabupaten di Sumatera Barat'
  },
  {
    step: 2,
    question: 'Rencananya berangkat tanggal berapa?',
    field: 'date',
    type: 'date'
  },
  {
    step: 3,
    question: 'Berapa hari kamu ingin berlibur?',
    field: 'duration',
    type: 'number',
    description: 'Jumlah hari (contoh: 3, 5, 7)'
  },
  {
    step: 4,
    question: 'Biasanya ingin mulai perjalanan sekitar jam berapa?',
    field: 'startTime',
    type: 'choice',
    choices: [
      { id: '08:00', label: '08:00 - Pagi', emoji: '🌅' },
      { id: '12:00', label: '12:00 - Siang', emoji: '☀️' },
      { id: '14:00', label: '14:00 - Sore', emoji: '🌤️' },
      { id: '18:00', label: '18:00 - Malam', emoji: '🌙' }
    ]
  },
  {
    step: 5,
    question: 'Berapa orang yang ikut?',
    field: 'travelers',
    type: 'number',
    description: 'Jumlah orang (contoh: 1, 2, 4)'
  },
  {
    step: 6,
    question: 'Berapa perkiraan budget perjalananmu (per orang)?',
    field: 'budget',
    type: 'choice',
    choices: [
      { id: '500000', label: 'Rp 500.000 - Hemat', emoji: '💰' },
      { id: '1000000', label: 'Rp 1.000.000 - Standar', emoji: '💵' },
      { id: '2000000', label: 'Rp 2.000.000 - Komfort', emoji: '💴' },
      { id: '5000000', label: 'Rp 5.000.000+ - Premium', emoji: '💎' }
    ]
  },
  {
    step: 7,
    question: 'Kamu menggunakan transportasi apa?',
    field: 'transportation',
    type: 'choice',
    choices: [
      { id: 'pribadi', label: 'Kendaraan pribadi', emoji: '🚗' },
      { id: 'motor', label: 'Motor', emoji: '🏍️' },
      { id: 'rental', label: 'Rental', emoji: '🚕' },
      { id: 'umum', label: 'Transportasi umum', emoji: '🚌' }
    ]
  },
  {
    step: 8,
    question: 'Apa yang paling kamu suka?',
    field: 'interests',
    type: 'multiselect',
    choices: [
      { id: 'alam', label: 'Alam', emoji: '❤️' },
      { id: 'pantai', label: 'Pantai', emoji: '🏖️' },
      { id: 'budaya', label: 'Budaya', emoji: '🏛️' },
      { id: 'kuliner', label: 'Kuliner', emoji: '🍜' },
      { id: 'fotografi', label: 'Fotografi', emoji: '📸' },
      { id: 'keluarga', label: 'Keluarga', emoji: '👨‍👩‍👧' },
      { id: 'religi', label: 'Religi', emoji: '🕌' }
    ]
  },
  {
    step: 9,
    question: 'Apakah kamu ingin rekomendasi kuliner halal?',
    field: 'halalPreference',
    type: 'yesno'
  },
  {
    step: 10,
    question: 'Apakah itinerary perlu mempertimbangkan lokasi masjid?',
    field: 'mosquePreference',
    type: 'yesno'
  },
  {
    step: 11,
    question: 'Tipe perjalanan yang kamu inginkan?',
    field: 'travelStyle',
    type: 'choice',
    choices: [
      { id: 'santai', label: 'Santai', emoji: '🌿' },
      { id: 'seimbang', label: 'Seimbang', emoji: '⚖️' },
      { id: 'padat', label: 'Padat', emoji: '⚡' }
    ]
  }
];

export class TravelPlannerManager {
  static getNextStep(plan: TravelPlan): PlannerStep | null {
    for (const step of PLANNER_STEPS) {
      const fieldValue = plan[step.field];
      if (fieldValue === undefined || fieldValue === null || fieldValue === '' || (Array.isArray(fieldValue) && fieldValue.length === 0)) {
        return step;
      }
    }
    return null; // All steps completed
  }

  static getProgress(plan: TravelPlan): number {
    let filled = 0;
    for (const step of PLANNER_STEPS) {
      const fieldValue = plan[step.field];
      if (fieldValue !== undefined && fieldValue !== null && fieldValue !== '' && (!Array.isArray(fieldValue) || fieldValue.length > 0)) {
        filled++;
      }
    }
    return Math.round((filled / PLANNER_STEPS.length) * 100);
  }

  static getConfirmationMessage(plan: TravelPlan, language: 'id' | 'en' = 'id'): string {
    if (language === 'id') {
      return `Baik, saya sudah mencatat rencana perjalananmu:

📍 Tujuan: ${plan.destination || '-'}
📅 Tanggal: ${plan.date ? new Date(plan.date).toLocaleDateString('id-ID') : '-'}
⏱️ Durasi: ${plan.duration ? plan.duration + ' hari' : '-'}
🕐 Jam mulai: ${plan.startTime || '-'}
👥 Jumlah: ${plan.travelers ? plan.travelers + ' orang' : '-'}
💰 Budget: ${plan.budget ? 'Rp' + plan.budget.toLocaleString('id-ID') : '-'}
🚗 Transportasi: ${plan.transportation || '-'}
❤️ Minat: ${plan.interests?.join(', ') || '-'}
🍛 Halal: ${plan.halalPreference ? 'Ya' : 'Tidak'}
🕌 Masjid: ${plan.mosquePreference ? 'Ya' : 'Tidak'}
🌿 Tipe: ${plan.travelStyle || '-'}

Apakah data ini sudah sesuai?`;
    } else {
      return `Okay, I've noted your travel plans:

📍 Destination: ${plan.destination || '-'}
📅 Date: ${plan.date ? new Date(plan.date).toLocaleDateString('en-US') : '-'}
⏱️ Duration: ${plan.duration ? plan.duration + ' days' : '-'}
🕐 Start time: ${plan.startTime || '-'}
👥 Travelers: ${plan.travelers ? plan.travelers + ' people' : '-'}
💰 Budget: ${plan.budget ? 'Rp' + plan.budget.toLocaleString('en-US') : '-'}
🚗 Transportation: ${plan.transportation || '-'}
❤️ Interests: ${plan.interests?.join(', ') || '-'}
🍛 Halal: ${plan.halalPreference ? 'Yes' : 'No'}
🕌 Mosque: ${plan.mosquePreference ? 'Yes' : 'No'}
🌿 Style: ${plan.travelStyle || '-'}

Is this data correct?`;
    }
  }

  static isComplete(plan: TravelPlan): boolean {
    return (
      !!plan.destination &&
      !!plan.date &&
      !!plan.duration &&
      !!plan.startTime &&
      !!plan.travelers &&
      !!plan.budget &&
      !!plan.transportation &&
      !!plan.interests &&
      plan.interests.length > 0 &&
      plan.halalPreference !== undefined &&
      plan.mosquePreference !== undefined &&
      !!plan.travelStyle
    );
  }
}

export default TravelPlannerManager;
