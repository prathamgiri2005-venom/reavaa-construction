// craco.config.js
const path = require("path");
require("dotenv").config();

// Check if we're in development/preview mode (not production build)
// Craco sets NODE_ENV=development for start, NODE_ENV=production for build
const isDevServer = process.env.NODE_ENV !== "production";

// Environment variable overrides
const config = {
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === "true",
};

// Conditionally load health check modules only if enabled
let WebpackHealthPlugin;
let setupHealthEndpoints;
let healthPluginInstance;

if (config.enableHealthCheck) {
  WebpackHealthPlugin = require("./plugins/health-check/webpack-health-plugin");
  setupHealthEndpoints = require("./plugins/health-check/health-endpoints");
  healthPluginInstance = new WebpackHealthPlugin();
}

let webpackConfig = {
  eslint: {
    configure: {
      extends: ["plugin:react-hooks/recommended"],
      rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
      },
    },
  },
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    configure: (webpackConfig) => {

      // Add ignored patterns to reduce watched directories
        webpackConfig.watchOptions = {
          ...webpackConfig.watchOptions,
          ignored: [
            '**/node_modules/**',
            '**/.git/**',
            '**/build/**',
            '**/dist/**',
            '**/coverage/**',
            '**/public/**',
        ],
      };

      // Add health check plugin to webpack if enabled
      if (config.enableHealthCheck && healthPluginInstance) {
        webpackConfig.plugins.push(healthPluginInstance);
      }
      return webpackConfig;
    },
  },
};

webpackConfig.devServer = (devServerConfig) => {
  // Add health check endpoints if enabled
  if (config.enableHealthCheck && setupHealthEndpoints && healthPluginInstance) {
    const originalSetupMiddlewares = devServerConfig.setupMiddlewares;

    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
      // Call original setup if exists
      if (originalSetupMiddlewares) {
        middlewares = originalSetupMiddlewares(middlewares, devServer);
      }

      // Setup health endpoints
      setupHealthEndpoints(devServer, healthPluginInstance);

      return middlewares;
    };
  }

  return devServerConfig;
};

// Wrap with visual edits (automatically adds babel plugin, dev server, and overlay in dev mode)
if (isDevServer) {
  try {
    // Patch visual-edits babel plugin to skip files in /components/three/
    // (R3F primitives cannot accept babel-injected x-line-number attribute)
    try {
      const vePath = require.resolve("@emergentbase/visual-edits/babel-plugin");
      const veBabelModule = require(vePath);
      if (veBabelModule && !veBabelModule.__patched_for_three) {
        const originalDefault = veBabelModule.default;
        const patched = function patchedVisualEditsPlugin(babel, opts) {
          const result = originalDefault(babel, opts);
          const origVisitor = result.visitor || {};
          const wrappedVisitor = {};
          for (const key of Object.keys(origVisitor)) {
            const orig = origVisitor[key];
            wrappedVisitor[key] = function (jsxPath, state) {
              const fname = state && state.filename ? state.filename : "";
              if (/components[\\/]three[\\/]/.test(fname)) return;
              return typeof orig === "function" ? orig.apply(this, arguments) : undefined;
            };
          }
          return Object.assign({}, result, { visitor: wrappedVisitor });
        };
        // Replace the cached module.exports entirely
        const cached = require.cache[vePath];
        if (cached) {
          const newExports = { __esModule: true, default: patched, __patched_for_three: true };
          cached.exports = newExports;
        }
        console.log("[craco] visual-edits babel plugin patched to skip /components/three/");
      }
    } catch (patchErr) {
      console.warn("[craco] visual-edits patch failed:", patchErr && patchErr.message);
    }
    const { withVisualEdits } = require("@emergentbase/visual-edits/craco");
    webpackConfig = withVisualEdits(webpackConfig, { enableVisualEdits: false });
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND' && err.message.includes('@emergentbase/visual-edits/craco')) {
      console.warn(
        "[visual-edits] @emergentbase/visual-edits not installed — visual editing disabled."
      );
    } else {
      throw err;
    }
  }
}

module.exports = webpackConfig;
