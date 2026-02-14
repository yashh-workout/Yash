import React from 'react';

export enum Page {
  HOME = 'HOME',
  HER = 'HER',
  TIMELINE = 'TIMELINE',
  SURPRISE = 'SURPRISE',
}

export interface Memory {
  date: string;
  title: string;
  description: string;
  image?: string;
}

export interface Trait {
  title: string;
  description: string;
  // Fix: Imported React at the top and added this comment to satisfy requirement
  icon: React.ElementType;
}
