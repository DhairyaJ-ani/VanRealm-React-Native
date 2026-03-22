import { 
  View, 
  FlatList, 
  Text, 
  StyleSheet, 
  TextInput, 
  Pressable, 
  ScrollView, 
  Alert, 
} from "react-native";
import { useState } from "react";
import { tours } from "../../constants/tours";
import { useRouter } from "expo-router";
import { theme } from "../../constants/theme";
import { migratePlantsToFirestore } from "../../utils/migrateData";

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSeed = async () => {
    try {
      await migratePlantsToFirestore();
      Alert.alert("Success", "Plant data seeded to Firestore!");
    } catch (e: any) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.subtitle}>Discover the AYUSH plant wisdom in your hands</Text>
        </View>
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>AYUSH for Daily Wellness</Text>
          <Text style={styles.heroText}>
            Traditional Indian systems combining Ayurveda, Yoga, Unani, Siddha and Homeopathy.
          </Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            placeholder="Search plants, uses or category"
            placeholderTextColor={theme.colors.textTertiary}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            returnKeyType="search"
          />
        </View>

        <View style={styles.cardGrid}>
          <Pressable style={styles.actionCard} onPress={() => router.push("/explore")}> 
            <Text style={styles.actionTitle}>Explore Plants</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => router.push("/tours")}> 
            <Text style={styles.actionTitle}>Guided Tours</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => router.push("/identify")}> 
            <Text style={styles.actionTitle}>Identify Plants</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => router.push("/bookmarks")}> 
            <Text style={styles.actionTitle}>Bookmarks</Text>
          </Pressable>
        </View>

        {/* <View style={styles.seedSection}>
          <Pressable style={styles.seedButton} onPress={handleSeed}>
            <Text style={styles.seedButtonText}>Seed Plant Data to Firebase</Text>
          </Pressable>
        </View> */}

        <View style={styles.tourHeader}>
          <Text style={styles.sectionTitle}>Guided Tours</Text>
          <Text style={styles.sectionSubtitle}>
            Explore plants grouped by learning themes.
          </Text>
        </View>

        <FlatList
          data={tours}
          horizontal
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={true}
          contentContainerStyle={styles.tourList}
          renderItem={({ item }) => (
            <Pressable
              style={styles.tourCard}
              onPress={() => router.push({ pathname: "/tour", params: { id: item.id } })}
            >
              <View style={styles.tourCardHeader}>
                <Text style={styles.tourType}>{item.type}</Text>
                <Text style={styles.tourCount}>{item.plantIds.length} plants</Text>
              </View>
              <Text style={styles.tourTitle}>{item.title}</Text>
              <Text style={styles.tourDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </Pressable>
          )}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xxxl,
  },
  header: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.size.xxxl,
    fontWeight: theme.typography.weight.heavy,
    color: theme.colors.primary,
  },
  subtitle: {
    fontSize: theme.typography.size.sm,
    color: theme.colors.primaryLight,
    marginTop: theme.spacing.xs,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.xl,
  },
  searchInput: {
    flex: 1,
    height: 48,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.white,
    fontSize: theme.typography.size.sm,
    color: theme.colors.text,
    ...theme.shadows.sm,
  },
  seedSection: {
    paddingHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.md,
  },
  seedButton: {
    height: 40,
    backgroundColor: theme.colors.warm,
    borderRadius: theme.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
    opacity: 0.8,
  },
  seedButtonText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontWeight: "600",
  },
  tourHeader: {
    paddingHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primaryLight,
  },
  sectionSubtitle: {
    fontSize: theme.typography.size.xs,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  heroCard: {
    marginHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.warm,
    ...theme.shadows.md,
  },
  heroTitle: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.heavy,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  heroText: {
    fontSize: theme.typography.size.xs,
    color: theme.colors.textSecondary,
    lineHeight: 18,
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.lg,
  },
  actionCard: {
    width: "48%",
    aspectRatio: 1.8,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: "center",
    ...theme.shadows.sm,
  },
  actionTitle: {
    fontSize: theme.typography.size.sm,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primary,
  },
  tourList: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  tourCard: {
    width: 240,
    minHeight: 140,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    marginRight: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.md,
  },
  tourCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  tourType: {
    fontSize: 10,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primaryLight,
    textTransform: "uppercase",
  },
  tourTitle: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text, 
  },
  tourDescription: {
    fontSize: theme.typography.size.xs,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    lineHeight: 16,
  },
  tourCount: {
    fontSize: 10,
    fontWeight: theme.typography.weight.semibold,
    color: theme.colors.bookmark,
  },
});