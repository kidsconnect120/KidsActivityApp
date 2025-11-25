import { StyleSheet, TextInput } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SearchScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Search Activities</ThemedText>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search by activity name, location, or type..."
        placeholderTextColor="#888"
      />
      
      <ThemedView style={styles.filterContainer}>
        <ThemedText type="subtitle">Filters</ThemedText>
        
        <ThemedView style={styles.filterRow}>
          <ThemedText>Date:</ThemedText>
          <ThemedText>Any Date</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.filterRow}>
          <ThemedText>Age Group:</ThemedText>
          <ThemedText>All Ages</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.filterRow}>
          <ThemedText>Activity Type:</ThemedText>
          <ThemedText>All Types</ThemedText>
        </ThemedView>
      </ThemedView>
      
      <ThemedView style={styles.resultsContainer}>
        <ThemedText>No activities found. Try adjusting your search criteria.</ThemedText>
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
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  filterContainer: {
    marginVertical: 16,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});