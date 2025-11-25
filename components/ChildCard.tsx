import { StyleSheet, Image } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface ChildCardProps {
  name: string;
  age: number;
  interests: string[];
}

export default function ChildCard({ name, age, interests }: ChildCardProps) {
  // Array of real child images from Unsplash
  const childImages = [
    'https://images.unsplash.com/photo-1543629204-9d558b9749d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80',
    'https://images.unsplash.com/photo-1543629204-9d558b9749d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80',
    'https://images.unsplash.com/photo-1543629204-9d558b9749d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80',
  ];

  // Select a random image for variety
  const randomImage = childImages[Math.floor(Math.random() * childImages.length)];

  return (
    <ThemedView style={styles.card}>
      <ThemedView style={styles.header}>
        <Image 
          source={{ uri: randomImage }} 
          style={styles.avatar}
        />
        <ThemedView style={styles.info}>
          <ThemedText type="defaultSemiBold">{name} (Age {age})</ThemedText>
          <ThemedText style={styles.interests}>
            Interests: {interests.join(', ')}
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginVertical: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  interests: {
    marginTop: 4,
    fontSize: 14,
  },
});