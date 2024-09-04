const nextTranslate = require("next-translate");

const IP_API_URL = "http://ip-api.com/json/"; // The base URL of your IP-API

module.exports = {
  ...nextTranslate(),
  transpilePackages: ["@deck.gl/layers", "@mapbox/tiny-sdf"],
  experimental: {
    esmExternals: "loose",
  },
  devIndicators: {
    buildActivity: false,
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
