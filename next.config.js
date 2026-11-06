const nextTranslate = require("next-translate");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const path = require("path");

const IP_API_URL = "http://ip-api.com/json/";

module.exports = {
  ...nextTranslate(),
  // `next build` lints by default. `.eslintrc.json` extends `next/core-web-vitals`, whose TS
  // override loads `@typescript-eslint/parser`, and that parser needs `typescript` as a peer
  // dependency. `.npmrc` sets legacy-peer-deps=true, so npm never installs it and the build
  // dies with "ESLint: Failed to load parser ... Cannot find module 'typescript'".
  // Nothing consumes lint output at build time — run `npm run lint` locally instead.
  eslint: { ignoreDuringBuilds: true },
  compiler: {
    styledComponents: true,
  },
  transpilePackages: ["@deck.gl/layers", "@mapbox/tiny-sdf"],
  experimental: {
    esmExternals: "loose",
  },
  swcMinify: false,
  devIndicators: {
    buildActivity: false,
  },
  webpack: (config, { webpack, isServer }) => {
    config.resolve.alias["rbush"] = path.resolve(__dirname, "rbush-default.js");
    if (!isServer) {
      config.plugins.push(
        new CopyWebpackPlugin({
          patterns: [
            {
              from: path.join(
                __dirname,
                "node_modules/cesium/Build/Cesium/Workers"
              ),
              to: path.join(__dirname, "public/Cesium/Workers"),
            },
            {
              from: path.join(
                __dirname,
                "node_modules/cesium/Build/Cesium/ThirdParty"
              ),
              to: path.join(__dirname, "public/Cesium/ThirdParty"),
            },
            {
              from: path.join(
                __dirname,
                "node_modules/cesium/Build/Cesium/Assets"
              ),
              to: path.join(__dirname, "public/Cesium/Assets"),
            },
            {
              from: path.join(
                __dirname,
                "node_modules/cesium/Build/Cesium/Widgets"
              ),
              to: path.join(__dirname, "public/Cesium/Widgets"),
            },
          ],
        })
      );
    }

    config.plugins.push(
      new webpack.DefinePlugin({
        CESIUM_BASE_URL: JSON.stringify("/Cesium"),
      })
    );

    config.resolve.exportsFields = [];

    return config;
  },
  async rewrites() {
    return [
      {
        source: "/api/ip/:path*",
        destination: `${IP_API_URL}:path*`,
      },
    ];
  },

  // ✅ PENTING: Allow iframe dari domain client
  async headers() {
    return [
      // Dengan /id prefix (production)
      {
        source: "/id/goodcity/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *", // Atau specify domain client
          },
        ],
      },
      {
        source: "/id/alternate-route-planner/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
      {
        source: "/id/crowd-management/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
      // Tanpa /id prefix (localhost fallback)
      {
        source: "/goodcity/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
      {
        source: "/alternate-route-planner/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
      {
        source: "/crowd-management/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
    ];
  },
};
