import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../../shared/types';

interface FavoritesContextType {
  favorites: Product[];
  addToFavorites: (product: Product) => void;
  removeFromFavorites: (id: string) => void;
  isInFavorites: (id: string) => boolean;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider');
  return context;
};

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (product: Product) => setFavorites(prev => [...prev, product]);
  const removeFromFavorites = (id: string) => setFavorites(prev => prev.filter(p => p.id !== id));
  const isInFavorites = (id: string) => favorites.some(p => p.id === id);
  const favoritesCount = favorites.length;

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isInFavorites, favoritesCount }}>
      {children}
    </FavoritesContext.Provider>
  );
};