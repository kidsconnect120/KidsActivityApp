import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function MessagesScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <ThemedText style={styles.headerText}>Messages</ThemedText>
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Your Messages</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Recent Conversations</ThemedText>
        
        <ThemedView style={styles.messageCard}>
          <ThemedText style={{color:'black'}} type="defaultSemiBold">Michael Chen</ThemedText>
          <ThemedText style={{color:'black'}}>Thanks for organizing the playdate! The kids had a great time.</ThemedText>
          <ThemedText style={styles.timestamp}>2 hours ago</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.messageCard}>
          <ThemedText style={{color:'black'}} type="defaultSemiBold">Jennifer Williams</ThemedText>
          <ThemedText style={{color:'black'}} >Is the art class still happening this Saturday?</ThemedText>
          <ThemedText style={styles.timestamp}>1 day ago</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.messageCard}>
          <ThemedText style={{color:'black'}} type="defaultSemiBold">School Parents Group</ThemedText>
          <ThemedText style={{color:'black'}}>New field trip announcement for next month</ThemedText>
          <ThemedText style={styles.timestamp}>3 days ago</ThemedText>
        </ThemedView>
      </ThemedView>
      
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Start a New Conversation</ThemedText>
        <ThemedText>Connect with other parents about activities and playdates</ThemedText>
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
  messageCard: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  timestamp: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});