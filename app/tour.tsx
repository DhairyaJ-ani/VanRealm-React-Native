import { View, Text, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { tours } from "../constants/tours";
import { plants } from "../constants/plants";
import PlantCard from "../components/PlantCard";
import { theme } from "../constants/theme";

export default function TourDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const tour = tours.find((t) => t.id === id);

  if (!tour) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Tour not found</Text>
      </View>
    );
  }

  const tourPlants = plants.filter((plant) => tour.plantIds.includes(plant.id));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{tour.title}</Text>
        <Text style={styles.subtitle}>{tour.description}</Text>
      </View>

      <FlatList
        data={tourPlants}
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
            <Text style={styles.emptyText}>No plants in this tour.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
  },
  errorText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.size.md,
  },
  header: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.size.xxl,
    fontWeight: theme.typography.weight.heavy,
    color: theme.colors.primary,
  },
  subtitle: {
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  list: {
    paddingBottom: theme.spacing.xxl,
  },
  emptyContainer: {
    padding: theme.spacing.xxxl,
    alignItems: "center",
  },
  emptyText: {
    color: theme.colors.textTertiary,
    fontSize: theme.typography.size.sm,
  },
});
