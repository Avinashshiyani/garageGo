import { createContext, useContext, useState } from 'react';

export function useFavoriteState() {
  const [saved, setSaved] = useState<string[]>([]);
  function toggle(name: string) {
    setSaved(current => current.includes(name)
      ? current.filter(item => item !== name)
      : [...current, name]);
  }
  return { saved, toggle };
}

export const Favorites = createContext<ReturnType<typeof useFavoriteState> | null>(null);

export function useFavorites() {
  const state = useContext(Favorites);
  if (!state) throw new Error('Favorites must be used inside Favorites.Provider');
  return state;
}
