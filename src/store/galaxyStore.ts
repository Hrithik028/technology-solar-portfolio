import { create } from 'zustand';
import { DestinationId, destinations } from '../data/portfolio';

interface GalaxyState {
  currentDestination: DestinationId;
  selectedProjectId: string | null;
  selectedDestinationInfoId: DestinationId | null;
  introSkipped: boolean;
  reducedMotion: boolean;
  muted: boolean;
  setDestination: (id: DestinationId) => void;
  openDestinationInfo: (id: DestinationId) => void;
  closeDestinationInfo: () => void;
  nextDestination: () => void;
  previousDestination: () => void;
  selectProject: (id: string | null) => void;
  skipIntro: () => void;
  setReducedMotion: (value: boolean) => void;
  toggleMuted: () => void;
  completeIntro: () => void;
}

const order = destinations.map((destination) => destination.id);

export const useGalaxyStore = create<GalaxyState>((set, get) => ({
  currentDestination: 'overview',
  selectedProjectId: null,
  selectedDestinationInfoId: null,
  introSkipped: false,
  reducedMotion: false,
  muted: false,
  setDestination: (id) =>
    set({
      currentDestination: id,
      selectedProjectId: null,
      selectedDestinationInfoId: null,
      introSkipped: true,
    }),
  openDestinationInfo: (id) =>
    set({
      currentDestination: id,
      selectedProjectId: null,
      selectedDestinationInfoId: id,
      introSkipped: true,
    }),
  closeDestinationInfo: () => set({ selectedDestinationInfoId: null }),
  nextDestination: () => {
    const currentIndex = order.indexOf(get().currentDestination);
    const nextIndex = Math.min(order.length - 1, currentIndex + 1);
    get().setDestination(order[nextIndex]);
  },
  previousDestination: () => {
    const currentIndex = order.indexOf(get().currentDestination);
    const previousIndex = Math.max(0, currentIndex - 1);
    get().setDestination(order[previousIndex]);
  },
  selectProject: (id) => set({ selectedProjectId: id, selectedDestinationInfoId: null }),
  skipIntro: () => set({ introSkipped: true, currentDestination: 'core', selectedDestinationInfoId: null }),
  completeIntro: () => set({ introSkipped: true }),
  setReducedMotion: (value) => set({ reducedMotion: value }),
  toggleMuted: () => set((state) => ({ muted: !state.muted })),
}));
