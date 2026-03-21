import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'rslib_provider',

  exposes: {
    './RulesEngine': './src/bootstrap',
  },

  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});