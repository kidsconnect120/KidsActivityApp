import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface ActivityCardProps {
  title: string;
  description: string;
  date: string;
  location: string;
  type: string;
  imageUrl?: string;
  includesOrphans?: boolean;
  orphanSpots?: number;
  orphanSpotsReserved?: number;
  onPress: () => void;
}

export default function ActivityCard({ 
  title, 
  description, 
  date, 
  location, 
  type, 
  imageUrl, 
  includesOrphans,
  orphanSpots,
  orphanSpotsReserved,
  onPress 
}: ActivityCardProps) {
  const handleImageError = (error: any) => {
    console.log('Image loading error for URL:', imageUrl, error);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <ThemedView style={styles.content}>
        {imageUrl && (
          <Image 
            source={{ uri: imageUrl }} 
            style={styles.image}
            contentFit="cover"
          />
        )}
        <ThemedText type="subtitle">{title}</ThemedText>
        <ThemedText style={styles.description}>{description}</ThemedText>
        
        {/* Orphan inclusion information */}
        {includesOrphans && (
          <ThemedView style={styles.orphanInfo}>
            <ThemedText style={styles.orphanText}>
              ♡ Includes orphans: {orphanSpotsReserved}/{orphanSpots} spots reserved
            </ThemedText>
          </ThemedView>
        )}
        
        <ThemedView style={styles.details}>
          <ThemedText style={styles.detailText}>{date}</ThemedText>
          <ThemedText style={styles.detailText}>{location}</ThemedText>
          <ThemedText style={[styles.detailText, styles.type]}>{type}</ThemedText>
        </ThemedView>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  description: {
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  orphanInfo: {
    backgroundColor: '#E6F4FE',
    padding: 8,
    marginHorizontal: 16,
    borderRadius: 6,
    marginBottom: 8,
  },
  orphanText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 12,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
  },
  type: {
    backgroundColor: '#007AFF',
    color: 'white',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
});