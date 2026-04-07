import { useState, useEffect } from 'react';

export function useProgress(carId: string) {
  const storageKey = `jaecoo-progress-${carId}`;
  
  const [completedSections, setCompletedSections] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(completedSections));
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, [completedSections, storageKey]);

  const toggleSection = (sectionId: string) => {
    setCompletedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const getProgress = (totalSections: number) => {
    if (totalSections === 0) return 0;
    return Math.round((completedSections.length / totalSections) * 100);
  };

  return { completedSections, toggleSection, getProgress };
}
