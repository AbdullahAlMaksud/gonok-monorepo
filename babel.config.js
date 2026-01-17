module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      // 'react-native-unistyles/plugin' // Unistyles plugin - enabling might crash if native module missing?
      // Actually, plugin is for compile time.
    ],
  };
};
