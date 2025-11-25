import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import ActivityCard from '@/components/ActivityCard';
import { useRouter } from 'expo-router';
import { useRealTimeActivities } from '@/hooks/useRealTimeData';

export default function ActivitiesListScreen() {
  const { activities, loading } = useRealTimeActivities();
  const router = useRouter();

  const handleActivityPress = (id: string) => {
    router.push(`/activity-detail?id=${id}`);
  };

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading activities...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>All Activities</ThemedText>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ActivityCard
            title={item.title}
            description={item.description}
            date={item.date.toDateString()}
            location={item.location}
            type={item.type}
            imageUrl={item.imageUrl}
            includesOrphans={item.includesOrphans}
            orphanSpots={item.orphanSpots}
            orphanSpotsReserved={item.orphanSpotsReserved}
            onPress={() => handleActivityPress(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
});