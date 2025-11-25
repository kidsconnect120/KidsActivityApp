import { ImageSourcePropType } from 'react-native';

export type ActivityType = 'playdate' | 'field_trip' | 'class' | 'sports' | 'other';

export interface Activity {
  id: string;
  title: string;
  description: string;
  type: ActivityType;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
  organizerId: string;
  participants: string[]; // Array of user IDs
  maxParticipants: number;
  minAge: number;
  maxAge: number;
  cost: number; // In cents
  imageUrl?: string;
  // Orphan inclusion information
  includesOrphans: boolean;
  orphanSpots: number;
  orphanSpotsReserved: number;
  createdAt: Date;
  updatedAt: Date;
}