import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'container',
  remotes: {
    RulesEngine: 'rules_engine@http://localhost:8001/mf-manifest.json',
  },
  shareStrategy: 'loaded-first',
  dts: false, 
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});
