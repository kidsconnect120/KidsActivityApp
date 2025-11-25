import { StyleSheet, Image } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80' }}
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome to KidsConnect!</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.introContainer}>
        <ThemedText style={styles.introText}>
          Connect with other parents and discover amazing activities for your children. 
          From playdates to educational field trips, find events that match your child's interests.
        </ThemedText>
      </ThemedView>
      
      {/* Orphan inclusion highlight */}
      <ThemedView style={[styles.sectionContainer, styles.orphanHighlight]}>
        <ThemedText type="subtitle" style={[styles.sectionTitle, styles.blackText]}>Inclusive Community ♡</ThemedText>
        <ThemedText style={[styles.introText, styles.blackText]}>
          At KidsConnect, we believe in building an inclusive community. For every 10 members in an activity, 
          we reserve 2-3 spots specifically for orphans, ensuring they can participate and build meaningful connections.
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.featuresContainer}>
        <ThemedView style={styles.featureCard}>
          <IconSymbol size={40} name="person.2.fill" color="#007AFF" />
          <ThemedText type="subtitle" style={[styles.featureTitle, styles.blackText]}>Connect with Families</ThemedText>
          <ThemedText style={[styles.featureDescription, styles.darkText]}>
            Meet other parents in your area and build a community around shared interests.
          </ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.featureCard}>
          <IconSymbol size={40} name="gamecontroller.fill" color="#34C759" />
          <ThemedText type="subtitle" style={[styles.featureTitle, styles.blackText]}>Discover Activities</ThemedText>
          <ThemedText style={[styles.featureDescription, styles.darkText]}>
            Browse hundreds of activities, from sports to arts and crafts, tailored for kids.
          </ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.featureCard}>
          <IconSymbol size={40} name="calendar.badge.plus" color="#FF9500" />
          <ThemedText type="subtitle" style={[styles.featureTitle, styles.blackText]}>Organize Events</ThemedText>
          <ThemedText style={[styles.featureDescription, styles.darkText]}>
            Create your own activities and invite other families to join in the fun.
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerImage: {
    height: '100%',
    width: '100%',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  introContainer: {
    marginVertical: 16,
  },
  introText: {
    fontSize: 16,
    lineHeight: 24,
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
  featuresContainer: {
    marginVertical: 16,
  },
  featureCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  featureTitle: {
    marginVertical: 8,
  },
  featureDescription: {
    color: '#666',
  },
  blackText: {
    color: '#000000',
  },
  darkText: {
    color: '#333333',
  },
});