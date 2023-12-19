const nextTranslate = require("next-translate")

module.exports = {
  ...nextTranslate(),
  transpilePackages: ["@deck.gl/layers", "@mapbox/tiny-sdf"],
  experimental: {
    esmExternals: "loose",
  },
  devIndicators: {
    buildActivity: false
  }
}
