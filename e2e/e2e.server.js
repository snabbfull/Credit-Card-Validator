const webpack = require("webpack");
const WebpackDevServer = require("webpack-dev-server");
const config = require("../webpack.config");

async function startServer() {
  const compiler = webpack(config);

  const devServerOptions = {
    port: 9000,
    host: "localhost",
    open: false,
    hot: false,
    static: {
      directory: "./dist",
      watch: true,
    },
    client: {
      logging: "info",
    },
    ...config.devServer,
  };

  const server = new WebpackDevServer(devServerOptions, compiler);

  console.log(">>> Starting WebpackDevServer...");
  try {
    await server.start();
    console.log("✅ WebpackDevServer started on http://localhost:9000");
    if (process.send) {
      console.log(">>> Sending 'ok' to parent process");
      process.send("ok");
    }
  } catch (err) {
    console.error("❌ Failed to start dev server:", err);
    process.exit(1);
  }
}

startServer();
