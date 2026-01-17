/**
 * useOnThisDayEvents Hook
 * Fetches Wikipedia On This Day events with offline support
 * Note: Bengali Wikipedia doesn't have On This Day API, using English Wikipedia
 */
import { OnThisDayEvent, OnThisDayState } from "@/src/types/onThisDay";
import NetInfo from "@react-native-community/netinfo";
import { useCallback, useEffect, useState } from "react";

// Bengali Wikipedia doesn't support On This Day API, so we use English
const API_BASE = "https://en.wikipedia.org/api/rest_v1/feed/onthisday/events";

export function useOnThisDayEvents() {
  const [state, setState] = useState<OnThisDayState>({
    events: [],
    isLoading: true,
    error: null,
    isOffline: false,
  });

  const fetchEvents = useCallback(async () => {
    // Check network status first
    const netState = await NetInfo.fetch();

    if (!netState.isConnected) {
      setState({
        events: [],
        isLoading: false,
        error: null,
        isOffline: true,
      });
      return;
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      isOffline: false,
    }));

    try {
      const today = new Date();
      const month = today.getMonth() + 1; // 1-indexed
      const day = today.getDate();

      const response = await fetch(`${API_BASE}/${month}/${day}`, {
        headers: {
          Accept: "application/json",
          "User-Agent": "GonokApp/1.0 (Bangla Calendar App)",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      const events: OnThisDayEvent[] = data.events || [];

      // Sort by year (most recent first) and limit to 20 events
      const sortedEvents = events.sort((a, b) => b.year - a.year).slice(0, 20);

      setState({
        events: sortedEvents,
        isLoading: false,
        error: null,
        isOffline: false,
      });
    } catch (error) {
      console.error("Error fetching On This Day events:", error);
      setState({
        events: [],
        isLoading: false,
        error: "ডেটা লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।",
        isOffline: false,
      });
    }
  }, []);

  // Fetch on mount and when network changes
  useEffect(() => {
    fetchEvents();

    // Subscribe to network changes
    const unsubscribe = NetInfo.addEventListener((netState) => {
      if (netState.isConnected && state.isOffline) {
        // Network came back, refetch
        fetchEvents();
      }
    });

    return () => unsubscribe();
  }, []);

  const retry = useCallback(() => {
    fetchEvents();
  }, [fetchEvents]);

  return {
    ...state,
    retry,
  };
}
