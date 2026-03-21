import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'container',
  remotes: {
    provider: 'rslib_provider@http://localhost:8001/mf-manifest.json',
  },
  shareStrategy: 'loaded-first',
  dts: false, 
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
  html:{
    template: './src/index.html',
  },
});
