import { createContext, useContext, useState, type ReactNode } from 'react';

export type DistanceUnit = 'km' | 'miles';

type SettingsContextValue = {
  unit: DistanceUnit;
  setUnit: (unit: DistanceUnit) => void;
  toggleUnit: () => void;
  formatDistance: (distanceKm: number) => string;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [unit, setUnit] = useState<DistanceUnit>('km');

  function toggleUnit() {
    setUnit((prev) => (prev === 'km' ? 'miles' : 'km'));
  }

  function formatDistance(distanceKm: number) {
    if (unit === 'miles') {
      return `${(distanceKm * 0.621371).toFixed(1)} mi`;
    }
    return `${distanceKm.toFixed(1)} km`;
  }

  return (
    <SettingsContext.Provider value={{ unit, setUnit, toggleUnit, formatDistance }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return ctx;
}