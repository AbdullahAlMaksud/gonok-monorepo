/**
 * On This Day Events Types
 * Types for Wikipedia On This Day API
 */

export interface WikipediaPage {
  title: string;
  displaytitle?: string;
  extract?: string;
  thumbnail?: {
    source: string;
    width: number;
    height: number;
  };
}

export interface OnThisDayEvent {
  year: number;
  text: string;
  pages?: WikipediaPage[];
}

export interface OnThisDayResponse {
  events: OnThisDayEvent[];
}

export interface OnThisDayState {
  events: OnThisDayEvent[];
  isLoading: boolean;
  error: string | null;
  isOffline: boolean;
}
