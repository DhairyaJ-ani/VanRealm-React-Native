import { View, FlatList, Text, StyleSheet, TextInput } from "react-native";
import { useMemo, useState } from "react";
import { plants } from "../../constants/plants";
import PlantCard from "../../components/PlantCard";
import { useRouter } from "expo-router";
import { theme } from "../../constants/theme";

export default function ExploreScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredPlants = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    if (!normalized) return plants;

    return plants.filter((plant) => {
      const haystack = `${plant.name} ${plant.botanicalName} ${plant.uses.join(" ")}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [search]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore Plants</Text>
        <Text style={styles.subtitle}>Search and discover AYUSH plant profiles.</Text>
      </View>

      <TextInput
        placeholder="Search by common name, scientific name, or use"
        placeholderTextColor={theme.colors.textTertiary}
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <FlatList
        data={filteredPlants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <PlantCard
            plant={item}
            onPress={() =>
              router.push({
                pathname: "/plant",
                params: { id: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No plants found.</Text>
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
  searchInput: {
    marginHorizontal: theme.spacing.xl,
    height: 44,
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.white,
    paddingHorizontal: theme.spacing.md,
    fontSize: theme.typography.size.sm,
    color: theme.colors.text,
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
    fontSize: theme.typography.size.sm 
  },
});