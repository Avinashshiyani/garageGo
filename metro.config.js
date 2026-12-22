const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    resolveRequest(context, moduleName, platform) {
      // Use Zod's CommonJS exports to avoid namespace re-exports in its ESM build.
      const isZod = moduleName === 'zod' || moduleName.startsWith('zod/');
      return context.resolveRequest(
        isZod ? { ...context, isESMImport: false } : context,
        moduleName,
        platform,
      );
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
