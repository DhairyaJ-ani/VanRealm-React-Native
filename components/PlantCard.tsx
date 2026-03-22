import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { assetMap } from "../constants/assetMap";
import { theme } from "../constants/theme";

export default function PlantCard({ plant, onPress }: any) {
  const asset = assetMap[plant.assetKey];

  return (
    <TouchableOpacity onPress={onPress} style={styles.touchable} activeOpacity={0.85}>
      <View style={styles.card}>
        <View style={styles.imageWrapper}>
          {asset?.image ? (
            <Image source={asset.image} style={styles.image} resizeMode="cover" />
          ) : (
            <View style={styles.placeholder} />
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{plant.name}</Text>
          <Text style={styles.subText}>{plant.botanicalName}</Text>
          {plant.uses?.length ? (
            <Text style={styles.subText} numberOfLines={1}>
              {plant.uses.join(", ")}
            </Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchable: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    ...theme.shadows.md,
  },
  imageWrapper: {
    width: 72,
    height: 72,
    borderRadius: theme.borderRadius.lg,
    overflow: "hidden",
    backgroundColor: theme.colors.background,
    marginRight: theme.spacing.md,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    width: "100%",
    height: "100%",
    backgroundColor: theme.colors.border,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
  },
  subText: {
    fontSize: theme.typography.size.xs,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});