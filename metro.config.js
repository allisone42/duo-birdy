const { getDefaultConfig } = require("expo/metro-config");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

config.resolver.assetExts = [
  ...new Set([
    ...config.resolver.assetExts,
    "wasm",
    "ogg",
    "mp3",
    "wav",
    "jpg",
    "jpeg",
    "png",
  ]),
];

module.exports = config;
