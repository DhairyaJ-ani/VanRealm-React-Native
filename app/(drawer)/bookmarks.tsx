import { View, FlatList, Text, StyleSheet } from "react-native";
import { plants } from "../../constants/plants";
import PlantCard from "../../components/PlantCard";
import { useBookmarks } from "../../hooks/useBookmarks";
import { useRouter } from "expo-router";
import { theme } from "../../constants/theme";

export default function BookmarksScreen() {
  const router = useRouter();
  const { bookmarkedIds } = useBookmarks();

  const bookmarkedPlants = plants.filter((plant) => bookmarkedIds.includes(plant.id));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bookmarks</Text>
        <Text style={styles.subtitle}>Your saved AYUSH plants.</Text>
      </View>

      <FlatList
        data={bookmarkedPlants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <PlantCard
            plant={item}
            onPress={() => router.push({ pathname: "/plant", params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No bookmarks yet. Tap the bookmark icon on a plant's page to save it.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background 
  },
  header: { 
    paddingHorizontal: theme.spacing.xl, 
    paddingTop: theme.spacing.xl, 
    paddingBottom: theme.spacing.md 
  },
  title: { 
    fontSize: theme.typography.size.xxl, 
    fontWeight: theme.typography.weight.heavy, 
    color: theme.colors.primary 
  },
  subtitle: { 
    fontSize: theme.typography.size.sm, 
    color: theme.colors.textSecondary, 
    marginTop: theme.spacing.xs 
  },
  list: { 
    paddingBottom: theme.spacing.xxl 
  },
  emptyContainer: { 
    padding: theme.spacing.xxxl, 
    alignItems: "center" 
  },
  emptyText: { 
    color: theme.colors.textTertiary, 
    fontSize: theme.typography.size.sm,
    textAlign: "center",
  },
});