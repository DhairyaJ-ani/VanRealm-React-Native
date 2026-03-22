import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { plants } from "../constants/plants";
import { assetMap } from "../constants/assetMap";
import { useBookmarks } from "../hooks/useBookmarks";
import { theme } from "../constants/theme";
import PlantViewer3D from "../components/PlantViewer3D";

export default function PlantDetail() {
  const { id } = useLocalSearchParams();
  const { store, toggleBookmark } = useBookmarks();

  const plant = plants.find((p) => p.id === id);
  const asset = assetMap[plant?.assetKey as string];
  const primaryImage = asset?.image ?? asset?.images?.[0];
  const model = asset?.model;

  if (!plant) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Plant not found</Text>
      </View>
    );
  }

  const entry = store[plant?.id ?? ""];
  const isBookmarked = entry?.bookmarked ?? false;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>{plant.name}</Text>
          <Text style={styles.subTitle}>{plant.botanicalName}</Text>
        </View>

        <Pressable
          style={[styles.bookmarkButton, isBookmarked && styles.bookmarked]}
          onPress={() => toggleBookmark(plant.id)}
        >
          <Ionicons 
            name={isBookmarked ? "bookmark" : "bookmark-outline"} 
            size={16} 
            color={isBookmarked ? theme.colors.bookmark : theme.colors.textSecondary} 
          />
          <Text style={[styles.bookmarkText, isBookmarked && styles.bookmarkedTextActive]}>
            {isBookmarked ? " Bookmarked" : " Bookmark"}
          </Text>
        </Pressable>
      </View>

      {model ? (
        <View style={styles.modelContainer}>
          <Text style={styles.viewerLabel}>Interactive 3D Model</Text>
          <PlantViewer3D model={model} />
        </View>
      ) : primaryImage ? (
        <Image source={primaryImage} style={styles.mainImage} resizeMode="cover" />
      ) : (
        <View style={styles.imagePlaceholder} />
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About this Plant</Text>
        <Text style={styles.sectionContent}>{plant.description}</Text>
      </View>

      <View style={styles.cardRow}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>AYUSH System</Text>
          <Text style={styles.cardValue}>{plant.ayushSystems.join(", ")}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Parts Used</Text>
          <Text style={styles.cardValue}>{plant.partsUsed.join(", ")}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Therapeutic Uses</Text>
        <View style={styles.listContainer}>
          {plant.therapeuticUses.map((use, index) => (
            <View key={index} style={styles.listItem}>
              <View style={styles.bullet} />
              <Text style={styles.listText}>{use}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Precautions</Text>
        <View style={styles.listContainer}>
          {plant.precautions.map((precaution, index) => (
            <View key={index} style={styles.listItem}>
              <View style={[styles.bullet, { backgroundColor: theme.colors.textSecondary }]} />
              <Text style={styles.listText}>{precaution}</Text>
            </View>
          ))}
        </View>
      </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.xl,
    paddingBottom: theme.spacing.xxxl,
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing.lg,
  },
  headerTextContainer: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.size.xxl,
    fontWeight: theme.typography.weight.heavy,
    color: theme.colors.primary,
  },
  subTitle: {
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    fontStyle: "italic",
  },
  bookmarkButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.border,
  },
  bookmarked: {
    backgroundColor: theme.colors.bookmarkBg,
  },
  bookmarkText: {
    fontSize: theme.typography.size.xs,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.textSecondary,
  },
  bookmarkedTextActive: {
    color: theme.colors.bookmark,
  },
  mainImage: {
    width: "100%",
    height: 240,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.xl,
    ...theme.shadows.md,
  },
  imagePlaceholder: {
    width: "100%",
    height: 240,
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.border,
    marginBottom: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primaryLight,
    marginBottom: theme.spacing.sm,
  },
  sectionContent: {
    fontSize: theme.typography.size.sm,
    color: theme.colors.text,
    lineHeight: 22,
  },
  cardRow: {
    flexDirection: "row",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  card: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardLabel: {
    fontSize: theme.typography.size.xs,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.textSecondary,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  cardValue: {
    fontSize: theme.typography.size.sm,
    fontWeight: theme.typography.weight.semibold,
    color: theme.colors.text,
  },
  listContainer: {
    marginTop: theme.spacing.xs,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: theme.spacing.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.primary,
    marginTop: 8,
    marginRight: theme.spacing.sm,
  },
  listText: {
    flex: 1,
    fontSize: theme.typography.size.sm,
    color: theme.colors.text,
    lineHeight: 20,
  },
  modelContainer: {
    marginBottom: theme.spacing.xl,
  },
  viewerLabel: {
    fontSize: theme.typography.size.xs,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.textSecondary,
    marginBottom: 8,
    textTransform: "uppercase",
  },
});