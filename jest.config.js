module.exports = {
  preset: "react-native",
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  transformIgnorePatterns: [
    "node_modules/(?!(@react-native|react-native" +
    "|@react-navigation|react-native-gesture-handler" +
    "|react-native-reanimated|react-native-safe-area-context" +
    ")/)"
  ],
};
