const glob = require("glob");
const path = require("path");

module.exports = {
  entry: glob.sync("./src/scripts/*.js").reduce((acc, item) => {
    const name = item.match(/.src\/scripts\/([\s\S]*?).js/)[1];
    acc[name] = item;
    return acc;
  }, {}),
  output: {
    chunkFilename: "[name].js",
    publicPath: "/",
  },
  optimization: {
    splitChunks: {
      cacheGroups: {
        vendor: {
          test: /node_modules/,
          enforce: true,
        },
      },
    },
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [["@babel/preset-env", { modules: false }]],
          },
        },
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
};
