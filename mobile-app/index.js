// Import unistyles configuration BEFORE expo-router entry
// This ensures StyleSheet.configure runs before any StyleSheet.create
import "./src/lib/unistyles";

// Now import expo-router entry
import "expo-router/entry";
