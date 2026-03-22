import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import moduleFederationConfig from './module-federation.config';
const isProd = process.env.NODE_ENV === 'production';


export default defineConfig({
  plugins: [pluginReact(), pluginModuleFederation(moduleFederationConfig)],
  server: {
    port: 8001,
  },
  html:{
    template: './src/index.html',
  }
  // output: {
  //   assetPrefix: isProd
  //     ? '/marketing/latest/'
  //     : 'http://localhost:8081/',
  // },
});
