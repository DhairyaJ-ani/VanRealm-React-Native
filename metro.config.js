const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Ensure Metro can resolve GLB/GLTF 3D model assets used in the app.
// Expo's default resolver doesn't include them by default.
config.resolver.assetExts.push("glb", "gltf", "bin");

module.exports = config;
