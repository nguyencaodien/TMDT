export type ArtType = 'fixed' | 'auction';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  university?: string;
  role: 'user' | 'admin';
}

export interface Art {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  artistId: string;
  artistName: string;
  type: ArtType;
  price?: number; // For fixed price
  startingBid?: number; // For auction
  currentBid?: number; // For auction
  endTime?: string; // For auction (ISO string)
  createdAt: string;
  category: string;
  tags: string[];
}

export interface Bid {
  id: string;
  artId: string;
  bidderId: string;
  bidderName: string;
  amount: number;
  timestamp: string;
}
