import React from 'react';

export interface Effect {
  id: string;
  title: string;
  description: string;
  categories: string[];
  tags: string[];
  dateAdded: string;
  likes: number;
  code: string; // Changed from object to single string for React Component
  component: React.ComponentType;
}

export type Category = 'all' | 'text' | 'background' | 'hover' | 'card' | 'button' | 'loader';