const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require("copy-webpack-plugin");
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const path = require('path');

const STYLE_LOADER = {
    loader: "style-loader",
    options: {
        injectType: 'lazyStyleTag',
        insert: require.resolve('./scripts/insert-styles-into-target.js'),
    }
};

module.exports = {
    devtool: 'inline-source-map',
    mode: 'production',
    devServer: {
        static: {
            directory: path.join(__dirname, 'public'),
        },
        compress: true,
        port: 3002,
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: [
                    STYLE_LOADER,
                    "css-loader",
                ],
            },
            {
                test: /\.scss$/i,
                use: [
                    STYLE_LOADER,
                    "css-loader",
                    "sass-loader",
                ],
            },
            {
                test: /\.ts?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
        ],
    },
    resolve: {
        extensions: ['.ts', '.js'],
        alias: {
            '@xaski*': path.resolve(__dirname, './library/src/'),
            'app*': path.resolve(__dirname, './src/app/'),
        },
    },
    output: {
        filename: '[contenthash].bundle.js',
        path: path.resolve(__dirname, 'dist'),
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html',
            style: './src/index.css',
            favicon: "public/favicon.ico",
        }),
        new CopyPlugin({
            patterns: [
                { from: path.resolve(__dirname, "public/styles.css"), },
                // { from: path.resolve(__dirname, "public/logo-center.png"), },
                // { from: path.resolve(__dirname, "public/logo.png"), },
            ],
        }),
        new CleanWebpackPlugin(),
    ]
};