import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { getActivityById, joinActivity } from '@/services/activityService';
import { Activity } from '@/models/Activity';
import { useRealTimeActivities } from '@/hooks/useRealTimeData';

export default function ActivityDetailScreen() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useLocalSearchParams();
  const { id } = params;
  const { activities } = useRealTimeActivities();

  useEffect(() => {
    if (id) {
      // Try to find the activity in the real-time data first
      const realTimeActivity = activities.find(a => a.id === id);
      if (realTimeActivity) {
        setActivity(realTimeActivity);
        setLoading(false);
      } else {
        // Fallback to loading from service
        loadActivity(id as string);
      }
    }
  }, [id, activities]);

  const loadActivity = async (activityId: string) => {
    try {
      const data = await getActivityById(activityId);
      setActivity(data || null);
    } catch (error) {
      console.error('Error loading activity:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinActivity = async () => {
    if (!activity) return;
    
    try {
      const success = await joinActivity(activity.id, 'currentUser'); // In a real app, this would be the actual user ID
      if (success) {
        Alert.alert('Success', 'You have joined this activity!');
        // The UI will automatically update due to real-time data
      } else {
        Alert.alert('Error', 'Failed to join activity. It might be full.');
      }
    } catch (error) {
      console.error('Error joining activity:', error);
      Alert.alert('Error', 'Failed to join activity. Please try again.');
    }
  };

  const handleImageError = (error: any) => {
    console.log('Image loading error in activity detail:', activity?.imageUrl, error);
  };

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading activity details...</ThemedText>
      </ThemedView>
    );
  }

  if (!activity) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Activity not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {activity.imageUrl ? (
        <Image 
          source={{ uri: activity.imageUrl }} 
          style={styles.headerImage}
          contentFit="cover"
        />
      ) : (
        <ThemedView style={styles.placeholderImage}>
          <ThemedText>No Image Available</ThemedText>
        </ThemedView>
      )}
      
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>{activity.title}</ThemedText>
        
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="subtitle">Description</ThemedText>
          <ThemedText>{activity.description}</ThemedText>
        </ThemedView>
        
        {/* Orphan inclusion information */}
        {activity.includesOrphans && (
          <ThemedView style={[styles.infoContainer, styles.orphanHighlight]}>
            <ThemedText style={{color:'black'}} type="subtitle">Inclusive Activity ♡</ThemedText>
            <ThemedText style={{color:'black'}}>
              This activity includes orphans in our community. We have reserved {activity.orphanSpots} spots specifically for orphans, 
              of which {activity.orphanSpotsReserved} have been reserved so far.
            </ThemedText>
            <ThemedText style={styles.orphanStats}>
              Spots reserved: {activity.orphanSpotsReserved}/{activity.orphanSpots}
            </ThemedText>
          </ThemedView>
        )}
        
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="subtitle">Date & Time</ThemedText>
          <ThemedText>{activity.date.toDateString()} • {activity.startTime} - {activity.endTime}</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="subtitle">Location</ThemedText>
          <ThemedText>{activity.location}</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="subtitle">Age Range</ThemedText>
          <ThemedText>{activity.minAge} - {activity.maxAge} years old</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="subtitle">Cost</ThemedText>
          <ThemedText>${(activity.cost / 100).toFixed(2)}</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="subtitle">Participants</ThemedText>
          <ThemedText>{activity.participants.length} families registered • {activity.maxParticipants - activity.participants.length} spots available</ThemedText>
          {activity.includesOrphans && (
            <ThemedText style={styles.orphanSpotInfo}>
              (Includes {activity.orphanSpotsReserved} orphans out of {activity.orphanSpots} reserved spots)
            </ThemedText>
          )}
        </ThemedView>
        
        <ThemedView style={styles.buttonContainer}>
          <ThemedText style={styles.button} onPress={handleJoinActivity}>
            Join Activity
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerImage: {
    width: '100%',
    height: 200,
  },
  placeholderImage: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 16,
  },
  infoContainer: {
    marginVertical: 16,
  },
  orphanHighlight: {
    backgroundColor: '#E6F4FE',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  orphanStats: {
    fontWeight: 'bold',
    marginTop: 8,
    color: '#007AFF',
  },
  orphanSpotInfo: {
    fontStyle: 'italic',
    color: '#007AFF',
    marginTop: 4,
  },
  buttonContainer: {
    marginVertical: 16,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    color: 'white',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
});