import { StyleSheet, Image } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import ChildCard from '@/components/ChildCard';

export default function ProfileScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80' }}
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Sarah Johnson</ThemedText>
        <HelloWave />
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Your Information</ThemedText>
        <ThemedText>Email: sarah.johnson@example.com</ThemedText>
        <ThemedText>Phone: (555) 123-4567</ThemedText>
        <ThemedText>Location: Anytown, USA</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Your Children</ThemedText>
        <ChildCard 
          name="Emma Johnson" 
          age={5} 
          interests={['Art', 'Music']} 
        />
        <ChildCard 
          name="Noah Johnson" 
          age={3} 
          interests={['Sports', 'Outdoors']} 
        />
      </ThemedView>
      
      {/* Orphan inclusion information */}
      <ThemedView style={[styles.sectionContainer, styles.orphanHighlight]}>
        <ThemedText style={{color:'black'}} type="subtitle">Community Impact ♡</ThemedText>
        <ThemedText style={{color:'black'}}> 
          By participating in our activities, you're helping build an inclusive community. 
          For every 10 families in an activity, we ensure 2-3 spots are reserved for orphans, 
          giving them opportunities to connect and participate.
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Your Network</ThemedText>
        <ThemedText>Connected Families: 12</ThemedText>
        <ThemedText>Recent Connections: 3</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Your Activities</ThemedText>
        <ThemedText>Organized: 2 activities</ThemedText>
        <ThemedText>Participating: 5 activities</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Preferences</ThemedText>
        <ThemedText>Notification Settings: Email & Push</ThemedText>
        <ThemedText>Favorite Activity Types: Playdates, Classes</ThemedText>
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
    alignItems: 'center',
    gap: 8,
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
});