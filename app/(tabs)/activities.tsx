import { StyleSheet, Image } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ActivitiesScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1543629204-9d558b9749d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80' }}
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Kids Activities</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.introContainer}>
        <ThemedText>
          Browse through various activities, playdates, and field trips organized by parents in your area. 
          Connect with other families and give your kids memorable experiences!
        </ThemedText>
      </ThemedView>
      
      {/* Orphan inclusion information */}
      <ThemedView style={[styles.sectionContainer, styles.orphanHighlight]}>
        <ThemedText style={{color:'black'}} type="subtitle">Inclusive Activities ♡</ThemedText>
        <ThemedText style={{color:'black'}}>
          All our activities follow an inclusive model where for every 10 participants, 
          2-3 spots are reserved specifically for orphans. This ensures that all children 
          have the opportunity to participate and build meaningful connections.
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Activity Categories</ThemedText>
        
        <ThemedView style={styles.categoryContainer}>
          <ThemedText type="defaultSemiBold">Playdates</ThemedText>
          <ThemedText>
            Casual meetups for kids to play together. Perfect for toddlers and young children.
          </ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.categoryContainer}>
          <ThemedText type="defaultSemiBold">Field Trips</ThemedText>
          <ThemedText>
            Educational outings to museums, zoos, parks, and other interesting locations.
          </ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.categoryContainer}>
          <ThemedText type="defaultSemiBold">Classes & Workshops</ThemedText>
          <ThemedText>
            Structured learning experiences in art, music, science, cooking, and more.
          </ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.categoryContainer}>
          <ThemedText type="defaultSemiBold">Sports & Outdoors</ThemedText>
          <ThemedText>
            Physical activities like soccer, swimming, hiking, and playground adventures.
          </ThemedText>
        </ThemedView>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Popular Activities</ThemedText>
        <ThemedText>
          Check out what other parents are organizing in your area!
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Create Your Own</ThemedText>
        <ThemedText>
          Have an idea for a fun activity? Organize it yourself and invite other families to join!
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: '100%',
    width: '100%',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  introContainer: {
    marginVertical: 16,
  },
  sectionContainer: {
    marginVertical: 16,
  },
  orphanHighlight: {
    backgroundColor: '#E6F4FE',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  sectionTitle: {
    marginBottom: 12,
  },
  categoryContainer: {
    paddingVertical: 8,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});