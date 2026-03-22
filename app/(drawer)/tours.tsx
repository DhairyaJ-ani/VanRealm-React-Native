import { View, FlatList, Text, StyleSheet, Pressable } from "react-native";
import { tours } from "../../constants/tours";
import { useRouter } from "expo-router";
import { theme } from "../../constants/theme";

export default function ToursScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Guided Tours</Text>
        <Text style={styles.subtitle}>
          Browse curated AYUSH collections with supporting plants.
        </Text>
      </View>

      <FlatList
        data={tours}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push({ pathname: "/tour", params: { id: item.id } })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardType}>{item.type}</Text>
              <Text style={styles.cardCount}>{item.plantIds.length} plants</Text>
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.description}</Text>
          </Pressable>
        )}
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
  card: {
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    ...theme.shadows.md,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  cardType: {
    fontSize: theme.typography.size.xs,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primaryLight,
    textTransform: "uppercase",
  },
  cardTitle: { 
    fontSize: theme.typography.size.md, 
    fontWeight: theme.typography.weight.bold, 
    color: theme.colors.text 
  },
  cardSubtitle: { 
    fontSize: theme.typography.size.xs, 
    color: theme.colors.textSecondary, 
    marginTop: theme.spacing.xs 
  },
  cardCount: { 
    fontSize: theme.typography.size.xs, 
    fontWeight: theme.typography.weight.bold, 
    color: theme.colors.bookmark 
  },
});