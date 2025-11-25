import { StyleSheet, TextInput } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CreateActivityScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Create New Activity</ThemedText>
      
      <ThemedView style={styles.formGroup}>
        <ThemedText style={styles.label}>Activity Title</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Enter activity title"
          placeholderTextColor="#888"
        />
      </ThemedView>
      
      <ThemedView style={styles.formGroup}>
        <ThemedText style={styles.label}>Description</ThemedText>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe your activity"
          placeholderTextColor="#888"
          multiline
          numberOfLines={4}
        />
      </ThemedView>
      
      <ThemedView style={styles.formGroup}>
        <ThemedText style={styles.label}>Activity Type</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Select type"
          placeholderTextColor="#888"
        />
      </ThemedView>
      
      <ThemedView style={styles.formGroup}>
        <ThemedText style={styles.label}>Date & Time</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Select date and time"
          placeholderTextColor="#888"
        />
      </ThemedView>
      
      <ThemedView style={styles.formGroup}>
        <ThemedText style={styles.label}>Location</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Enter location"
          placeholderTextColor="#888"
        />
      </ThemedView>
      
      <ThemedView style={styles.formGroup}>
        <ThemedText style={styles.label}>Age Range</ThemedText>
        <ThemedView style={styles.row}>
          <TextInput
            style={[styles.input, styles.smallInput]}
            placeholder="Min age"
            placeholderTextColor="#888"
            keyboardType="numeric"
          />
          <ThemedText style={styles.toText}>to</ThemedText>
          <TextInput
            style={[styles.input, styles.smallInput]}
            placeholder="Max age"
            placeholderTextColor="#888"
            keyboardType="numeric"
          />
        </ThemedView>
      </ThemedView>
      
      <ThemedView style={styles.buttonContainer}>
        <ThemedText style={styles.button}>Create Activity</ThemedText>
      </ThemedView>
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
  formGroup: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallInput: {
    flex: 1,
    marginRight: 8,
  },
  toText: {
    marginHorizontal: 8,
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