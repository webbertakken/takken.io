/**
 * Makes a source map of every script that visitors get, and names it in none of them. The maps tell
 * which line of this repository an error came from. They are not for the site itself.
 */
function sourceMapsPlugin() {
  return {
    name: 'source-maps-plugin',
    configureWebpack: (_config, isServer) =>
      !isServer && process.env.VERCEL_ENV === 'production' ? { devtool: 'hidden-source-map' } : {},
  }
}

module.exports = sourceMapsPlugin
