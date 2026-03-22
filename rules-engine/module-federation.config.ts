import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'rules_engine',

  exposes: {
    './RulesEngineApp': './src/bootstrap',
  },

  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});