module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-native-community|react-native-gesture-handler|@react-navigation|react-native-vector-icons|react-native-reanimated|react-native-worklets|react-native-maps|react-native-markdown-display|react-native-image-viewing|react-native-image-picker|react-native-device-info|react-native-animatable|@reduxjs/toolkit|react-redux|immer|redux-persist|react-native-fast-image|react-native-linear-gradient|react-native-modal|react-native-paper|react-native-permissions|react-native-safe-area-context|react-native-screens|react-native-svg|react-native-toast-message|@shopify/flash-list)/)',
  ],
};
