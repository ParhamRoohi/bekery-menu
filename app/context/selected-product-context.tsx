"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Product } from '../(routes)/menu/productlist/types';

interface SelectedProductState {
  selectedProduct: Product | null;
  selectedVariantIndex: number | null;
}

interface SelectedProductContextType {
  selectedProductState: SelectedProductState;
  setSelectedProduct: (product: Product | null, variantIndex: number | null) => void;
}

const SelectedProductContext = createContext<SelectedProductContextType | undefined>(undefined);

export const SelectedProductProvider = ({ children }: { children: ReactNode }) => {
  const [selectedProductState, setSelectedProductState] = useState<SelectedProductState>(() => {
    if (typeof window !== 'undefined') {
      const savedState = localStorage.getItem('selectedProduct');
      return savedState ? JSON.parse(savedState) : { selectedProduct: null, selectedVariantIndex: null };
    }
    return { selectedProduct: null, selectedVariantIndex: null };
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('selectedProduct', JSON.stringify(selectedProductState));
    }
  }, [selectedProductState]);

  const setSelectedProduct = (product: Product | null, variantIndex: number | null) => {
    setSelectedProductState({ selectedProduct: product, selectedVariantIndex: variantIndex });
  };

  return (
    <SelectedProductContext.Provider value={{ selectedProductState, setSelectedProduct }}>
      {children}
    </SelectedProductContext.Provider>
  );
};

export const useSelectedProduct = () => {
  const context = useContext(SelectedProductContext);
  if (context === undefined) {
    throw new Error('useSelectedProduct must be used within a SelectedProductProvider');
  }
  return context;
};