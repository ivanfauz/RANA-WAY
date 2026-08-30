/**
 * localStorage Persistence Service
 * Handles chat history and travel plan persistence
 */

import { TravelPlan } from './travelPlanner';

const CHAT_HISTORY_KEY = 'rana-way-chat-history';
const TRAVEL_PLAN_KEY = 'rana-way-travel-plan';
const GENERATED_ITINERARY_KEY = 'rana-way-generated-itinerary';
const PLANNER_STEP_KEY = 'rana-way-planner-step';

export interface StoredMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendations?: any[];
  type?: string;
  relatedLinks?: { label: string; path: string }[];
  timestamp: string;
  isPlanner?: boolean;
  plannerStep?: number;
}

export class PersistenceService {
  /**
   * Save chat messages to localStorage
   */
  static saveChatHistory(messages: StoredMessage[]): void {
    try {
      const serialized = messages.map(msg => ({
        ...msg,
        timestamp: new Date(msg.timestamp).toISOString()
      }));
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(serialized));
    } catch (error) {
      console.warn('Failed to save chat history:', error);
    }
  }

  /**
   * Load chat messages from localStorage
   */
  static loadChatHistory(): StoredMessage[] {
    try {
      const stored = localStorage.getItem(CHAT_HISTORY_KEY);
      if (!stored) return [];
      
      const messages = JSON.parse(stored) as StoredMessage[];
      return messages.map(msg => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      })) as any[];
    } catch (error) {
      console.warn('Failed to load chat history:', error);
      return [];
    }
  }

  /**
   * Clear chat history
   */
  static clearChatHistory(): void {
    try {
      localStorage.removeItem(CHAT_HISTORY_KEY);
    } catch (error) {
      console.warn('Failed to clear chat history:', error);
    }
  }

  /**
   * Save travel plan to localStorage
   */
  static saveTravelPlan(plan: TravelPlan): void {
    try {
      localStorage.setItem(TRAVEL_PLAN_KEY, JSON.stringify(plan));
    } catch (error) {
      console.warn('Failed to save travel plan:', error);
    }
  }

  /**
   * Load travel plan from localStorage
   */
  static loadTravelPlan(): TravelPlan | null {
    try {
      const stored = localStorage.getItem(TRAVEL_PLAN_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.warn('Failed to load travel plan:', error);
      return null;
    }
  }

  /**
   * Clear travel plan
   */
  static clearTravelPlan(): void {
    try {
      localStorage.removeItem(TRAVEL_PLAN_KEY);
    } catch (error) {
      console.warn('Failed to clear travel plan:', error);
    }
  }

  /**
   * Save generated itinerary
   */
  static saveItinerary(itinerary: any): void {
    try {
      localStorage.setItem(GENERATED_ITINERARY_KEY, JSON.stringify(itinerary));
    } catch (error) {
      console.warn('Failed to save itinerary:', error);
    }
  }

  /**
   * Load generated itinerary
   */
  static loadItinerary(): any {
    try {
      const stored = localStorage.getItem(GENERATED_ITINERARY_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.warn('Failed to load itinerary:', error);
      return null;
    }
  }

  /**
   * Clear itinerary
   */
  static clearItinerary(): void {
    try {
      localStorage.removeItem(GENERATED_ITINERARY_KEY);
    } catch (error) {
      console.warn('Failed to clear itinerary:', error);
    }
  }

  /**
   * Save planner step
   */
  static savePlannerStep(step: number): void {
    try {
      localStorage.setItem(PLANNER_STEP_KEY, JSON.stringify(step));
    } catch (error) {
      console.warn('Failed to save planner step:', error);
    }
  }

  /**
   * Load planner step
   */
  static loadPlannerStep(): number {
    try {
      const stored = localStorage.getItem(PLANNER_STEP_KEY);
      return stored ? JSON.parse(stored) : 0;
    } catch (error) {
      console.warn('Failed to load planner step:', error);
      return 0;
    }
  }

  /**
   * Clear all data
   */
  static clearAll(): void {
    try {
      localStorage.removeItem(CHAT_HISTORY_KEY);
      localStorage.removeItem(TRAVEL_PLAN_KEY);
      localStorage.removeItem(GENERATED_ITINERARY_KEY);
      localStorage.removeItem(PLANNER_STEP_KEY);
    } catch (error) {
      console.warn('Failed to clear all data:', error);
    }
  }

  /**
   * Check if localStorage is available
   */
  static isAvailable(): boolean {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }
}
