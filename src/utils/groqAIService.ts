/**
 * Groq AI Service - Enhanced AI responses using Groq API
 * Used as fallback/enhancement to local aiEngine
 */

export interface GroqMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface GroqResponse {
  text: string;
  isFromGroq: boolean;
  error?: string;
}

class GroqAIService {
  private apiKey: string;
  private model: string = 'llama-3.1-8b-instant';
  private endpoint: string = '/api/chat';

  constructor() {
    this.apiKey = import.meta.env.VITE_GROQ_API_KEY || '';
    this.model = import.meta.env.VITE_GROQ_MODEL || 'llama-3.1-8b-instant';
  }

  /**
   * Check if API is available through the local serverless route.
   * We intentionally do not require direct browser-side Groq credentials.
   */
  isConfigured(): boolean {
    return true;
  }

  /**
   * Send message to Groq API for enhanced response
   */
  async sendMessage(
    userMessage: string,
    language: 'id' | 'en',
    conversationHistory: GroqMessage[] = [],
    context?: string
  ): Promise<GroqResponse> {
    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage,
          language,
          conversationHistory,
          context,
          model: this.model
        })
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        return {
          text: '',
          isFromGroq: false,
          error: errorBody.error || `API Error: ${response.status}`
        };
      }

      const data = await response.json();
      return {
        text: data.text || '',
        isFromGroq: Boolean(data.isFromGroq),
        error: data.error
      };
    } catch (error) {
      console.error('Groq proxy API Error:', error);
      return {
        text: '',
        isFromGroq: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Get system prompt based on language and context
   */
  private getSystemPrompt(language: 'id' | 'en', context?: string): string {
    const basePrompt = language === 'id'
      ? `Anda adalah asisten perjalanan AI untuk Sumatra Barat. Anda membantu wisatawan merencanakan perjalanan, mencari destinasi, kuliner, hotel, dan masjid. Berikan respons yang natural, informatif, dan helpful.`
      : `You are an AI travel assistant for West Sumatra. You help tourists plan trips, find destinations, culinary, hotels, and mosques. Provide natural, informative, and helpful responses.`;

    if (context) {
      return `${basePrompt}\n\nContext: ${context}`;
    }

    return basePrompt;
  }

  /**
   * Get travel planner guidance from Groq
   */
  async getTravelPlannerGuidance(
    question: string,
    userResponse: string,
    language: 'id' | 'en'
  ): Promise<GroqResponse> {
    const prompt = language === 'id'
      ? `Pengguna ditanya: "${question}"\nPengguna menjawab: "${userResponse}"\n\nBerikan umpan balik singkat dan pertanyaan lanjutan yang relevan untuk travel planning.`
      : `User was asked: "${question}"\nUser answered: "${userResponse}"\n\nProvide brief feedback and ask the next relevant follow-up question for travel planning.`;

    return this.sendMessage(prompt, language);
  }

  /**
   * Generate creative itinerary description from Groq
   */
  async generateItineraryDescription(
    destination: string,
    duration: number,
    interests: string[],
    language: 'id' | 'en'
  ): Promise<GroqResponse> {
    const prompt = language === 'id'
      ? `Buat deskripsi itinerary yang menarik untuk perjalanan ${duration} hari ke ${destination} dengan minat: ${interests.join(', ')}. Deskripsi harus singkat, engaging, dan memotivasi.`
      : `Create an attractive itinerary description for a ${duration}-day trip to ${destination} with interests: ${interests.join(', ')}. Description should be brief, engaging, and motivating.`;

    return this.sendMessage(prompt, language);
  }

  /**
   * Get food recommendation descriptions
   */
  async describeCulinary(
    name: string,
    region: string,
    language: 'id' | 'en'
  ): Promise<GroqResponse> {
    const prompt = language === 'id'
      ? `Jelaskan singkat tentang kuliner "${name}" dari ${region}. Ceritakan rasa, bahan utama, dan mengapa wisatawan harus mencobanya. Maksimal 2 kalimat.`
      : `Briefly explain the culinary "${name}" from ${region}. Tell about its taste, main ingredients, and why tourists should try it. Maximum 2 sentences.`;

    return this.sendMessage(prompt, language);
  }

  /**
   * Get destination highlight from Groq
   */
  async getDestinationHighlight(
    name: string,
    region: string,
    language: 'id' | 'en'
  ): Promise<GroqResponse> {
    const prompt = language === 'id'
      ? `Buatkan 1-2 kalimat tentang keunikan "${name}" di ${region} yang menarik wisatawan.`
      : `Create 1-2 sentences about the uniqueness of "${name}" in ${region} that attracts tourists.`;

    return this.sendMessage(prompt, language);
  }

  /**
   * Translate or enhance user query
   */
  async enhanceQuery(
    query: string,
    language: 'id' | 'en'
  ): Promise<GroqResponse> {
    const prompt = language === 'id'
      ? `Perbaiki dan perjelas query travel ini: "${query}". Berikan versi yang lebih terstruktur untuk membantu pemrosesan.`
      : `Improve and clarify this travel query: "${query}". Provide a more structured version to help processing.`;

    return this.sendMessage(prompt, language);
  }
}

// Export singleton instance
export const groqAIService = new GroqAIService();
export default groqAIService;
