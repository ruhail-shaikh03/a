import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Memory = {
  id: string;
  date: string;
  location: string;
  title: string;
  note?: string;
};

interface MemoryStore {
  memories: Memory[];
  addMemory: (memory: Omit<Memory, 'id'>) => void;
  updateMemory: (id: string, updated: Partial<Omit<Memory, 'id'>>) => void;
  deleteMemory: (id: string) => void;
}

export const useMemoryStore = create<MemoryStore>()(
  persist(
    (set) => ({
      memories: [
        {
          id: '1',
          date: 'DEC 2021',
          location: 'THE INTERSECTION',
          title: 'Signal Detected',
          note: 'A chance encounter. The background noise of the city faded, and for the first time, the frequency was clear.',
        },
        {
          id: '2',
          date: 'JAN 2022',
          location: '3AM / ONLINE',
          title: 'Static & Starlight',
          note: 'Late night messages turning into morning glow. We were just pixels on a screen, but it felt like gravity.',
        },
        {
          id: '3',
          date: 'FEB 2022',
          location: 'NEON RAIN',
          title: 'First Convergence',
          note: 'The coffee shop on the corner. You wore that coat. I forgot how to speak for exactly 3 seconds.',
        },
        {
          id: '4',
          date: 'APR 2022',
          location: 'THE ROOFTOP',
          title: 'Orbit Established',
          note: 'Watching the city grid below. We mapped out a future that didn’t exist yet.',
        },
        {
          id: '5',
          date: 'JUN 2022',
          location: 'ANALOG WAVES',
          title: 'The Glitch',
          note: 'A misunderstanding. Static on the line. But we retuned the signal and came back stronger.',
        },
        {
          id: '6',
          date: 'AUG 2022',
          location: 'COASTLINE',
          title: 'Velocity',
          note: 'Driving with the windows down. The timeline accelerated. I knew then.',
        },
        {
          id: '7',
          date: 'DEC 2022',
          location: 'EVENT HORIZON',
          title: 'One Year Orbit',
          note: '365 days of data. The anomaly has become the constant.',
        },
        {
          id: '8',
          date: 'FEB 2023',
          location: 'DEEP SPACE',
          title: 'Binary Star',
          note: 'Valentine’s. Two objects orbiting a shared center of gravity.',
        },
        {
          id: '9',
          date: 'NOV 2023',
          location: 'THE VOID',
          title: 'Satellite View',
          note: 'Looking back at how far we’ve come. The map is vast, but we are the coordinates.',
        },
        {
          id: '10',
          date: 'FEB 2024',
          location: 'CURRENT POS',
          title: 'The Constant',
          note: 'You are the code that runs my world. To be continued...',
        },
      ],
      addMemory: (memory) =>
        set((state) => ({
          memories: [
            ...state.memories,
            { ...memory, id: Math.random().toString(36).substr(2, 9) },
          ],
        })),
      updateMemory: (id, updated) =>
        set((state) => ({
          memories: state.memories.map((m) =>
            m.id === id ? { ...m, ...updated } : m
          ),
        })),
      deleteMemory: (id) =>
        set((state) => ({
          memories: state.memories.filter((m) => m.id !== id),
        })),
    }),
    { name: 'midnight-bloom-storage-v2' } // Bumped version to v2 to ensure fresh 10 dates load
  )
);