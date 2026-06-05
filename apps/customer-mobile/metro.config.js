const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Watch only specific local packages
config.watchFolders = [
  path.resolve(workspaceRoot, 'packages'),
];

// 2. Force Metro to resolve modules from both local and monorepo root node_modules
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];
config.resolver.unstable_enableSymlinks = true;
config.resolver.unstable_enablePackageExports = true;

// 3. Polyfill Node.js core modules for web
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'crypto' && platform === 'web') {
    return {
      type: 'empty',
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
