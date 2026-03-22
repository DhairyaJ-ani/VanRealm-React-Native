import { useGLTF, OrbitControls } from "@react-three/drei/native";
import { Canvas } from "@react-three/fiber/native";
import React, { Suspense } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

function Model({ url }: { url: any }) {
  // GLTF loading for plants
  const { scene } = useGLTF(url) as any;

  return (
    <primitive
      object={scene}
      scale={2.0}
    />
  );
}

export default function PlantViewer3D({ model }: { model: any }) {
  if (!model) return null;

  return (
    <View style={styles.container}>
      <Suspense fallback={
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#1E6F3C" />
          <Text style={styles.loadingText}>Growing your plant...</Text>
        </View>
      }>
        <Canvas
          camera={{ position: [0, 1.2, 3.5], fov: 45 }}
          style={styles.canvas}
          onCreated={(state) => {
            const gl = state.gl;
            if (gl.debug) {
              gl.debug.checkShaderErrors = false;
            }
          }}
          gl={{
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
          }}
        >
          <ambientLight intensity={1.5} />
          <pointLight position={[5, 10, 5]} intensity={1.0} />
          <directionalLight position={[0, 5, 5]} intensity={1.0} />

          <Model url={model} />
          
          <OrbitControls 
            enablePan={false}
            enableDamping={true}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </Suspense>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 350,
    backgroundColor: "#f5f9f5",
    borderRadius: 24,
    overflow: "hidden",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#e0eade",
  },
  canvas: {
    flex: 1,
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f9f5",
  },
  loadingText: {
    marginTop: 10,
    color: "#1E6F3C",
    fontSize: 12,
    fontWeight: "600",
  }
});