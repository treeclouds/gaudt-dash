const nextTranslate = require("next-translate");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const path = require("path");

const IP_API_URL = "http://ip-api.com/json/"; // The base URL of your IP-API

module.exports = {
  ...nextTranslate(),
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
    // Add CopyWebpackPlugin configuration only for client-side builds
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

    // Add DefinePlugin configuration
    config.plugins.push(
      new webpack.DefinePlugin({
        CESIUM_BASE_URL: JSON.stringify("/Cesium"),
      })
    );

    // Adjust exportsFields if needed
    config.resolve.exportsFields = [];

    return config;
  },
  async rewrites() {
    return [
      {
        source: "/api/ip/:path*",
        destination: `${IP_API_URL}:path*`, // Proxy requests to the IP-API
      },
    ];
  },
};
