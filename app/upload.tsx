import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { pickImage } from "../utils/pickImage";
import { saveImageLocally } from "../utils/saveImage";
import { theme } from "../constants/theme";

export default function UploadScreen() {
  const [image, setImage] = useState<string | null>(null);

  const handlePick = async () => {
    const uri = await pickImage();
    if (!uri) return;

    const savedPath = await saveImageLocally(uri);
    setImage(savedPath);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Upload Photo</Text>
        <Text style={styles.subtitle}>
          Save photos of plants from your garden or trips for later identification.
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.imageContainer}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.previewImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>No image selected</Text>
            </View>
          )}
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]} 
          onPress={handlePick}
        >
          <Text style={styles.buttonText}>{image ? "Change Photo" : "Select Photo"}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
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
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    alignItems: "center",
  },
  imageContainer: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.white,
    ...theme.shadows.md,
    overflow: "hidden",
    marginBottom: theme.spacing.xxxl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    padding: theme.spacing.xxl,
  },
  placeholderText: {
    color: theme.colors.textTertiary,
    fontSize: theme.typography.size.md,
  },
  button: {
    backgroundColor: theme.colors.primary,
    height: 52,
    width: "100%",
    borderRadius: theme.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: theme.colors.white,
    fontWeight: theme.typography.weight.bold,
    fontSize: theme.typography.size.md,
  },
});