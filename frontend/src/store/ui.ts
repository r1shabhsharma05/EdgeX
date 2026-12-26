import { create } from 'zustand';
import { mockThroughputPoints } from '../services/mock';

interface UiState {
  screen: 'overview' | 'edge-network' | 'settings' | 'cache-rules' | 'origins' | 'ssl-tls' | 'log-explorer' | 'analytics' | 'waf';
  mapTab: 'traffic' | 'latency' | 'errors';
  searchQuery: string;
  throughputPoints: number[];
  setScreen: (screen: UiState['screen']) => void;
  setMapTab: (mapTab: UiState['mapTab']) => void;
  setSearchQuery: (searchQuery: string) => void;
  pushThroughput: (point: number) => void;
}

// Zustand: sirf UI state jo components ke beech share hota hai.
export const useUiStore = create<UiState>((set) => ({
  screen: 'overview',
  mapTab: 'traffic',
  searchQuery: '',
  throughputPoints: mockThroughputPoints,
  setScreen: (screen) => set({ screen }),
  setMapTab: (mapTab) => set({ mapTab }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  pushThroughput: (point) =>
    set((state) => ({ throughputPoints: [...state.throughputPoints, point].slice(-24) })),
}));
