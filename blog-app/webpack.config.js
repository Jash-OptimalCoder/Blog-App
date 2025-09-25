module.exports = {
  entry: "./src/client.jsx",
  output: {
    filename: "client.bundle.js",
    path: __dirname + "/dist",
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader", "postcss-loader"], // ← important
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx"],
  },
};
