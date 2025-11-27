import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ConnectionsScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <ThemedText style={styles.headerText}>Your Connections</ThemedText>
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Family & Friends</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Your Circle</ThemedText>
        <ThemedText>You have 12 connected families</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Recent Connections</ThemedText>
        <ThemedView style={styles.connectionCard}>
          <ThemedText style={{color:'black'}} type="defaultSemiBold">Michael Chen</ThemedText>
          <ThemedText style={{color:'black'}}>Connected 3 days ago</ThemedText>
          <ThemedText style={{color:'black'}}>2 children • Lives nearby</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.connectionCard}>
          <ThemedText style={{color:'black'}} type="defaultSemiBold">Jennifer Williams</ThemedText>
          <ThemedText style={{color:'black'}}>Connected 1 week ago</ThemedText>
          <ThemedText style={{color:'black'}}>1 child • Same school district</ThemedText>
        </ThemedView>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Find More Families</ThemedText>
        <ThemedText>Discover families with similar interests and nearby locations</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Invite Friends</ThemedText>
        <ThemedText>Share KidsConnect with other parents</ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerText: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingTop: 40,
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  sectionContainer: {
    marginVertical: 16,
  },
  connectionCard: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
});