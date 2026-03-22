import { useState } from "react";
import { 
  View, 
  Text, 
  Pressable, 
  StyleSheet, 
  Alert, 
  ScrollView, 
  Image,
  ActivityIndicator
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { theme } from "../constants/theme";
import { auth, addIdentificationToUser } from "../constants/firebase";

const PLANTNET_API_URL = "https://my-api.plantnet.org/v2/identify/all";

export default function IdentifyPlantScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async (useCamera: boolean) => {
    let result;
    if (useCamera) {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permission Denied", "Camera access is required to take photos.");
        return;
      }
      result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });
    } else {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permission Denied", "Storage access is required to pick photos.");
        return;
      }
      result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });
    }

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setResult(null); // Clear previous results
    }
  };

  const identifyPlant = async () => {
    if (!image) {
      Alert.alert("Error", "Please select an image first");
      return;
    }

    const apiKey = process.env.EXPO_PUBLIC_PLANTNET_API_KEY;
    if (!apiKey) {
      Alert.alert("Config Error", "PlantNet API key is missing. Please check your .env file.");
      return;
    }

    setLoading(true);
    try {
      const form = new FormData();
      form.append("images", {
        uri: image,
        name: "plant.jpg",
        type: "image/jpeg",
      } as any);
      form.append("organs", "leaf");

      const response = await fetch(`${PLANTNET_API_URL}?api-key=${apiKey}`, {
        method: "POST",
        body: form,
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });

      const json = await response.json();
      setResult(json);

      // Save to Firebase for record keeping
      if (auth.currentUser) {
        await addIdentificationToUser(auth.currentUser.uid, {
          imageUrl: image, // Ideally this would be an uploaded storage URL, but for now we keep local/temp URI or just record that an attempt was made
          timestamp: new Date().toISOString(),
          result: json.results?.[0]?.species?.scientificNameWithoutAuthor || "Unknown",
        });
      }
    } catch (err: any) {
      Alert.alert("Error", `Identification failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const topResult = result?.results?.[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Plant Identity</Text>
          <Text style={styles.subtitle}>
            Capture or upload a photo to identify plant species using AI.
          </Text>
        </View>

        <View style={styles.imageSection}>
          {image ? (
            <Image source={{ uri: image }} style={styles.previewImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderText}>No Photo Selected</Text>
            </View>
          )}
        </View>

        <View style={styles.buttonRow}>
          <Pressable 
            style={[styles.smallButton, styles.secondaryButton]} 
            onPress={() => pickImage(false)}
          >
            <Text style={styles.secondaryButtonText}>Gallery</Text>
          </Pressable>
          <Pressable 
            style={[styles.smallButton, styles.secondaryButton]} 
            onPress={() => pickImage(true)}
          >
            <Text style={styles.secondaryButtonText}>Camera</Text>
          </Pressable>
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.identifyButton,
            (!image || loading) && styles.disabledButton,
            pressed && styles.buttonPressed
          ]} 
          onPress={identifyPlant}
          disabled={!image || loading}
        >
          {loading ? (
            <ActivityIndicator color={theme.colors.white} />
          ) : (
            <Text style={styles.identifyButtonText}>Identify Plant</Text>
          )}
        </Pressable>

        {topResult && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Highest Match:</Text>
            <Text style={styles.speciesName}>{topResult.species.scientificNameWithoutAuthor}</Text>
            <Text style={styles.commonName}>{topResult.species.commonNames?.[0] || "No common name available"}</Text>
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>Confidence: {(topResult.score * 100).toFixed(1)}%</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background 
  },
  scrollContent: {
    padding: theme.spacing.xl,
    paddingBottom: 40,
  },
  header: { 
    marginBottom: theme.spacing.xl 
  },
  title: { 
    fontSize: theme.typography.size.xxl, 
    fontWeight: theme.typography.weight.heavy as any, 
    color: theme.colors.primary 
  },
  subtitle: { 
    fontSize: theme.typography.size.sm, 
    color: theme.colors.textSecondary, 
    marginTop: theme.spacing.xs 
  },
  imageSection: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.white,
    ...theme.shadows.md,
    overflow: "hidden",
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: theme.colors.textTertiary,
    fontSize: theme.typography.size.md,
  },
  buttonRow: {
    flexDirection: "row",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  smallButton: {
    flex: 1,
    height: 48,
    borderRadius: theme.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryButton: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  secondaryButtonText: {
    color: theme.colors.primary,
    fontWeight: theme.typography.weight.bold as any,
  },
  identifyButton: {
    backgroundColor: theme.colors.primary,
    height: 52,
    borderRadius: theme.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  identifyButtonText: {
    color: theme.colors.white,
    fontWeight: theme.typography.weight.bold as any,
    fontSize: theme.typography.size.md,
  },
  disabledButton: {
    backgroundColor: theme.colors.textTertiary,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  resultContainer: {
    marginTop: theme.spacing.xxl,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.md,
  },
  resultLabel: {
    fontSize: 10,
    fontWeight: theme.typography.weight.bold as any,
    color: theme.colors.primaryLight,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  speciesName: {
    fontSize: theme.typography.size.lg,
    fontWeight: theme.typography.weight.bold as any,
    color: theme.colors.text,
  },
  commonName: {
    fontSize: theme.typography.size.md,
    color: theme.colors.textSecondary,
    fontStyle: "italic",
    marginTop: 2,
  },
  scoreContainer: {
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  scoreText: {
    fontSize: theme.typography.size.xs,
    color: theme.colors.primary,
    fontWeight: theme.typography.weight.bold as any,
  },
});